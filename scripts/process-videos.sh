#!/usr/bin/env bash
# Turn client videos into website-ready MP4 + poster WebP. Originals are only read.
# Usage: scripts/process-videos.sh   (requires ffmpeg with libx264, and cwebp)
# Output: public/videos/<name>.mp4 (H.264, 720px wide, audio removed, faststart)
#         public/videos/<name>-poster.webp
# Audio is removed on purpose: nothing in these clips needs sound, and it avoids
# publishing incidental conversation.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/../More images"
OUT="$ROOT/public/videos"
mkdir -p "$OUT"
# name | source file | poster time (seconds)
while IFS='|' read -r name file t; do
  in="$(find "$SRC" -name "$file" -not -name '*.zip' | head -1)"
  ffmpeg -nostdin -v error -y -i "$in" -map 0:v:0 -an \
    -vf "scale=720:-2:flags=lanczos,format=yuv420p" \
    -c:v libx264 -profile:v high -level 4.0 -crf 27 -preset slow -movflags +faststart -map_metadata -1 \
    "$OUT/$name.mp4"
  tmp="$(mktemp -t poster).png"
  ffmpeg -nostdin -v error -y -ss "$t" -i "$in" -frames:v 1 -vf "scale=720:-2" "$tmp"
  cwebp -quiet -q 78 "$tmp" -o "$OUT/$name-poster.webp"
  rm -f "$tmp"
  echo "$name: $(du -k "$OUT/$name.mp4" | cut -f1) KB mp4, $(du -k "$OUT/$name-poster.webp" | cut -f1) KB poster"
done <<'LIST'
bathroom-shower-walkthrough|IMG_6581.MOV|0.6
bathroom-vanity-tub-in-progress|IMG_6212.MOV|0.4
LIST
