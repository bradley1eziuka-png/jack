#!/usr/bin/env python3
"""Turn client photographs into website-ready WebP files.

Usage:  python3 scripts/process-photos.py [--source "<path to New images>"]

Reads  content/published-photos.json   (which photos to publish, crops, alt text)
       docs/photo-inventory.json        (maps contact-sheet number -> original filename)
Writes public/images/projects/<name>.webp plus <name>-sm.webp (720px long edge) and,
       where worthwhile, <name>-xs.webp (400px short edge, 2-column phone cards) and
       <name>-md.webp (1080px long edge, full-width phone cards)
       src/lib/project-photos.generated.ts

Originals are only ever read. Per photo it: decodes HEIC/PNG with macOS `sips`,
applies EXIF orientation, crops phone-screenshot chrome (black bars, status bar,
thumbnail strip), converts Display P3 -> sRGB, applies an optional crop and
gentle gamma lift, optional privacy blur, resizes (never upscales), and writes WebP with all metadata
(EXIF/GPS/ICC) stripped.
Requires: python3 with Pillow + numpy, and macOS `sips`.
"""
import argparse
import io
import json
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageCms, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = ROOT.parent / "New images"
MORE_SOURCE = ROOT.parent / "More images"  # manifest entries with a "file" key read from here
OUT_DIR = ROOT / "public" / "images" / "projects"
TS_OUT = ROOT / "src" / "lib" / "project-photos.generated.ts"

SRGB = ImageCms.createProfile("sRGB")


def decode(path: Path, tmp: Path) -> Image.Image:
    """Decode any supported format to a PIL image, honouring EXIF orientation."""
    out = tmp / (path.stem.replace(" ", "_") + ".jpg")
    subprocess.run(
        ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "95", str(path), "--out", str(out)],
        check=True,
        capture_output=True,
    )
    im = Image.open(out)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            im = ImageCms.profileToProfile(im, src, SRGB, outputMode="RGB")
        except Exception as exc:  # leave colours untouched rather than fail
            print("  ! colour conversion skipped:", exc)
    return im


def crop_screenshot(im: Image.Image) -> Image.Image:
    """Keep only the photograph inside an iPhone Photos screenshot."""
    a = np.asarray(im).astype(int)
    rows = (a.max(axis=2) > 25).mean(axis=1) > 0.5
    best, start = (0, 0, 0), None
    for y, v in enumerate(list(rows) + [False]):
        if v and start is None:
            start = y
        if not v and start is not None:
            if y - start > best[0]:
                best = (y - start, start, y)
            start = None
    _, y0, y1 = best
    cols = (a[y0:y1].max(axis=2) > 25).mean(axis=0) > 0.5
    xs = np.where(cols)[0]
    return im.crop((int(xs[0]), y0, int(xs[-1]) + 1, y1))


def resize_long(im: Image.Image, long_edge: int) -> Image.Image:
    w, h = im.size
    scale = min(1.0, long_edge / max(w, h))  # never upscale
    if scale == 1.0:
        return im
    return im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", default=str(DEFAULT_SOURCE))
    args = ap.parse_args()
    source = Path(args.source)

    more_files = {p.name: p for p in MORE_SOURCE.rglob("*") if p.suffix.lower() in (".heic", ".jpg", ".jpeg", ".png")}
    inv = {e["n"]: e["file"] for e in json.loads((ROOT / "docs/photo-inventory.json").read_text())["photos"]}
    manifest = json.loads((ROOT / "content/published-photos.json").read_text())["photos"]
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    entries = []
    total = 0
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        cache: dict[int, Image.Image] = {}
        for e in manifest:
            # "file" = a photo from the "More images" folder; "n" = a "New images" contact-sheet number.
            n = e.get("file") or e["n"]
            if n not in cache:
                cache[n] = decode(more_files[n] if e.get("file") else source / inv[n], tmp)
                if next((x for x in manifest if (x.get("file") or x["n"]) == n and x.get("screenshot")), None):
                    cache[n] = crop_screenshot(cache[n])
            im = cache[n].copy()
            # Privacy: blur regions (fractions of the full frame, applied before cropping),
            # e.g. a person reflected in a mirror.
            for l, tp, r, b in e.get("blur", []):
                w, h = im.size
                region = (round(l * w), round(tp * h), round(r * w), round(b * h))
                im.paste(im.crop(region).filter(ImageFilter.GaussianBlur(max(w, h) / 90)), region)
            if e.get("box"):
                l, tp, r, b = e["box"]
                w, h = im.size
                im = im.crop((round(l * w), round(tp * h), round(r * w), round(b * h)))
            if e.get("gamma"):
                g = 1.0 / float(e["gamma"])
                lut = [round(255 * ((i / 255) ** g)) for i in range(256)]
                im = im.point(lut * 3)
            q = int(e.get("q", 78))
            big = resize_long(im, int(e.get("long", 1500)))
            big.save(OUT_DIR / f"{e['name']}.webp", "WEBP", quality=q, method=6)
            total += (OUT_DIR / f"{e['name']}.webp").stat().st_size
            extra = {}
            if e.get("noSm"):
                sm_name, sm_w = e["name"], big.size[0]
            else:
                sm = resize_long(im, int(e.get("sm", 720)))
                sm_name, sm_w = e["name"] + "-sm", sm.size[0]
                sm.save(OUT_DIR / f"{sm_name}.webp", "WEBP", quality=q - 4, method=6)
                total += (OUT_DIR / f"{sm_name}.webp").stat().st_size
                # Intermediate tiers, only when they are materially smaller than the next
                # tier up (avoids near-duplicate files).
                w0, h0 = im.size
                short_sm, short_big = min(sm.size), min(big.size)
                if short_sm * 0.8 >= 400 and min(w0, h0) >= 400:
                    xs = resize_long(im, round(400 * max(w0, h0) / min(w0, h0)))
                    xs_name = e["name"] + "-xs"
                    xs.save(OUT_DIR / f"{xs_name}.webp", "WEBP", quality=q - 4, method=6)
                    total += (OUT_DIR / f"{xs_name}.webp").stat().st_size
                    extra["xs"] = (xs_name, xs.size[0])
                if max(big.size) >= 1300:
                    md = resize_long(im, 1080)
                    md_name = e["name"] + "-md"
                    md.save(OUT_DIR / f"{md_name}.webp", "WEBP", quality=q - 2, method=6)
                    total += (OUT_DIR / f"{md_name}.webp").stat().st_size
                    extra["md"] = (md_name, md.size[0])
            entries.append((e, big.size, sm_name, sm_w, extra))
            print(f"{e['key']:28s} {str(n):>14s} {big.size[0]}x{big.size[1]}")

    lines = [
        "// GENERATED by scripts/process-photos.py from content/published-photos.json.",
        "// Do not edit by hand: change the manifest and re-run the script.",
        'import type { Photo } from "./photos";',
        "",
        "export const GENERATED_PHOTOS = {",
    ]
    for e, (w, h), sm_name, sm_w, extra in entries:
        lines.append(f"  {e['key']}: {{")
        lines.append(f'    src: "/images/projects/{e["name"]}.webp",')
        lines.append(f'    srcSm: "/images/projects/{sm_name}.webp",')
        lines.append(f"    width: {w},")
        lines.append(f"    height: {h},")
        lines.append(f"    widthSm: {sm_w},")
        if "xs" in extra:
            lines.append(f'    srcXs: "/images/projects/{extra["xs"][0]}.webp",')
            lines.append(f"    widthXs: {extra['xs'][1]},")
        if "md" in extra:
            lines.append(f'    srcMd: "/images/projects/{extra["md"][0]}.webp",')
            lines.append(f"    widthMd: {extra['md'][1]},")
        lines.append(f"    alt: {json.dumps(e['alt'])},")
        lines.append(f"    label: {json.dumps(e['label'])},")
        if e.get("position"):
            lines.append(f'    position: "{e["position"]}",')
        lines.append("  },")
    lines += ["} as const satisfies Record<string, Photo>;", ""]
    TS_OUT.write_text("\n".join(lines))
    print(f"\n{len(entries)} photos, {total / 1024 / 1024:.2f} MB written")


if __name__ == "__main__":
    sys.exit(main())
