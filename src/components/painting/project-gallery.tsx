import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Images, Play, X } from "lucide-react";

import { CATEGORY_LABELS, projectPhotos, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Photo } from "@/lib/photos";
import type { ProjectVideo } from "@/lib/project-videos";
import { PhotoImg } from "./photo";
import { ctaButton } from "./buttons";

function StatusBadge({ status, className }: { status: Project["status"]; className?: string }) {
  if (status !== "in-progress") return null;
  return (
    <span
      className={cn(
        "rounded-md bg-background/95 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-primary shadow-sm",
        className,
      )}
    >
      In Progress
    </span>
  );
}

// One project: cover photo, title, one factual sentence. The whole card opens
// the project's photo gallery (the heading holds the real button, so the card is
// a single keyboard stop).
// Cards are 4:5 frames with the photo cropped to fill them (object-cover). A
// landscape photo is therefore rendered wider than the card itself, so `sizes`
// is scaled by that crop factor to describe the true rendered image width.
function coverSizes(photo: Photo): string {
  const f = Math.max(1, photo.width / photo.height / (4 / 5));
  const k = f > 1.02 ? ` * ${f.toFixed(2)}` : "";
  return k
    ? `(min-width: 1024px) calc(360px${k}), (min-width: 640px) calc(45vw${k}), calc(46vw${k})`
    : "(min-width: 1024px) 360px, (min-width: 640px) 45vw, 46vw";
}

export function ProjectCard({
  project,
  onOpen,
  eager = false,
}: {
  project: Project;
  onOpen: (p: Project) => void;
  /** Load immediately (cards that are visible without scrolling). */
  eager?: boolean;
}) {
  const count = projectPhotos(project).length + (project.videos?.length ?? 0);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.14)] transition-all duration-300 focus-within:ring-2 focus-within:ring-brand/40 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.3)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <PhotoImg
          photo={project.cover}
          eager={eager}
          sizes={coverSizes(project.cover)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <StatusBadge status={project.status} className="absolute left-3 top-3" />
        {count > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-primary/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            <Images className="size-3.5" aria-hidden />
            {count}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand">
          {CATEGORY_LABELS[project.category]}
        </p>
        <h3 className="mt-1.5 font-display text-base font-semibold leading-snug tracking-tight text-primary sm:text-lg">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left focus:outline-none after:absolute after:inset-0"
            aria-haspopup="dialog"
          >
            {project.title}
            <span className="sr-only">
              , view{" "}
              {count > 1
                ? `${count} photos${project.videos?.length ? " and videos" : ""}`
                : "photo"}
            </span>
          </button>
        </h3>
        <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-muted-foreground sm:block">
          {project.summary}
        </p>
      </div>
    </article>
  );
}

// Grid of project cards that owns the lightbox state.
export function ProjectGrid({
  projects,
  className,
  priority = false,
}: {
  projects: Project[];
  className?: string;
  /** Load the first row of cover photos eagerly (use only when the grid is near the top of the page). */
  priority?: boolean;
}) {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <>
      <div className={cn("grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7", className)}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} onOpen={setActive} eager={priority && i < 3} />
        ))}
      </div>
      {active && <ProjectLightbox project={active} onClose={() => setActive(null)} />}
    </>
  );
}

type Item = { kind: "photo"; photo: Photo } | { kind: "video"; video: ProjectVideo };

// Click-to-play project video: native controls, no autoplay, and nothing but the
// poster is downloaded until the visitor presses play. The clips have no audio.
export function VideoPlayer({ video, className }: { video: ProjectVideo; className?: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={`${video.label}. ${video.description}`}
      className={className}
    >
      <source src={video.src} type="video/mp4" />
      Your browser can't play this video.
    </video>
  );
}

// Modal photo viewer built on the native <dialog> element, which supplies the
// focus trap, Escape-to-close and an inert background. Large photos load only
// once a project is opened; thumbnails use the small renditions.
export function ProjectLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const photos = projectPhotos(project);
  // Photographs first, then any videos (click-to-play, never preloaded).
  const items: Item[] = [
    ...photos.map((photo): Item => ({ kind: "photo", photo })),
    ...(project.videos ?? []).map((video): Item => ({ kind: "video", video })),
  ];
  // Open on the project's cover photo.
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      photos.findIndex((p) => p.src === project.cover.src),
    ),
  );
  const item = items[index] ?? items[0]!;
  const stageLabel =
    item.kind === "video"
      ? item.video.label
      : (project.stages?.find((s) => s.photo.src === item.photo.src)?.label ?? item.photo.label);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
      if (dialog.open) dialog.close();
    };
  }, []);

  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + items.length) % items.length),
    [items.length],
  );

  // Horizontal swipe on touch screens (the arrow buttons remain available).
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  function onTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    touchStart.current = t ? { x: t.clientX, y: t.clientY } : null;
  }
  function onTouchEnd(e: React.TouchEvent) {
    const start = touchStart.current;
    const t = e.changedTouches[0];
    touchStart.current = null;
    if (!start || !t || items.length < 2) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  }

  return (
    <dialog
      ref={ref}
      aria-label={`${project.title} photos`}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close(); // backdrop click
      }}
      className="m-auto max-h-[94svh] w-[min(96vw,64rem)] max-w-none overflow-hidden rounded-2xl border border-border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/80"
    >
      <div className="flex max-h-[94svh] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand">
              {CATEGORY_LABELS[project.category]}
              {project.status === "in-progress" && " · In Progress"}
            </p>
            <h2 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-primary sm:text-xl">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close photo viewer"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <X className="size-5" />
          </button>
        </div>

        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative flex min-h-0 flex-1 items-center justify-center bg-secondary/60 p-3 sm:p-5"
        >
          {item.kind === "photo" ? (
            <img
              key={item.photo.src}
              src={item.photo.src}
              width={item.photo.width}
              height={item.photo.height}
              alt={item.photo.alt}
              className="max-h-[56svh] w-auto max-w-full rounded-lg object-contain sm:max-h-[60svh]"
            />
          ) : (
            <VideoPlayer
              key={item.video.src}
              video={item.video}
              className="max-h-[56svh] w-auto max-w-full rounded-lg bg-black object-contain sm:max-h-[60svh]"
            />
          )}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/95 text-primary shadow-md transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:left-4"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/95 text-primary shadow-md transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-4"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </div>

        <div className="space-y-3 border-t border-border px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p className="text-sm font-semibold text-primary" aria-live="polite">
              {stageLabel}
              {items.length > 1 && (
                <span className="ml-2 font-normal text-muted-foreground">
                  <span className="sr-only">, item </span>
                  {index + 1} of {items.length}
                </span>
              )}
            </p>
            <p className="text-sm text-muted-foreground">
              {item.kind === "video" ? item.video.description : project.summary}
            </p>
          </div>
          {items.length > 1 && (
            <ul className="flex gap-2 overflow-x-auto pb-1" aria-label="Project photos and videos">
              {items.map((it, i) => {
                const isVideo = it.kind === "video";
                const label = isVideo ? it.video.label : it.photo.label;
                return (
                  <li key={isVideo ? it.video.src : it.photo.src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show ${isVideo ? "video" : "photo"} ${i + 1}: ${label}`}
                      aria-current={i === index}
                      className={cn(
                        "relative block overflow-hidden rounded-md border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                        i === index
                          ? "border-brand"
                          : "border-transparent opacity-70 hover:opacity-100",
                      )}
                    >
                      <img
                        src={isVideo ? it.video.poster : it.photo.srcSm}
                        width={isVideo ? 720 : it.photo.widthSm}
                        height={
                          isVideo
                            ? 1280
                            : Math.round((it.photo.widthSm * it.photo.height) / it.photo.width)
                        }
                        alt=""
                        loading="lazy"
                        className="h-14 w-auto object-cover sm:h-16"
                      />
                      {isVideo && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play className="size-5 fill-white text-white" aria-hidden />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <a
            href="/#estimate"
            onClick={() => ref.current?.close()}
            className={ctaButton({ variant: "solid", size: "md" }) + " w-full sm:w-auto"}
          >
            Request an Estimate
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </dialog>
  );
}
