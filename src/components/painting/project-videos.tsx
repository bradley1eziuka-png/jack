import { useEffect, useRef, useState } from "react";

import { CATEGORY_LABELS, type Project } from "@/lib/projects";
import { VideoPlayer } from "./project-gallery";

// Mounts its children only once the box is near the viewport, so a poster image
// below the fold is not downloaded with the page. The box reserves the video's
// aspect ratio, so nothing shifts when the player appears.
function LazyMount({
  width,
  height,
  children,
}: {
  width: number;
  height: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={near ? undefined : { aspectRatio: `${width} / ${height}` }}
      className={near ? undefined : "mx-auto max-h-[70svh] w-full rounded-xl bg-secondary"}
    >
      {near ? children : null}
    </div>
  );
}

// Short click-to-play clips from projects. Only the poster image loads with the
// page; the video file downloads when a visitor presses play. No autoplay.
export function ProjectVideos({ projects }: { projects: Project[] }) {
  const clips = projects.flatMap((project) =>
    (project.videos ?? []).map((video) => ({ project, video })),
  );
  if (clips.length === 0) return null;
  return (
    <ul className="mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
      {clips.map(({ project, video }) => (
        <li key={video.src}>
          <figure className="rounded-2xl border border-border bg-card p-3 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)] sm:p-4">
            <LazyMount width={video.width} height={video.height}>
              <VideoPlayer
                video={video}
                className="mx-auto h-auto max-h-[70svh] w-full rounded-xl bg-black object-contain"
              />
            </LazyMount>
            <figcaption className="px-1 pb-1 pt-4">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand">
                {CATEGORY_LABELS[project.category]} · {project.title}
              </span>
              <span className="mt-1 block font-display text-base font-semibold tracking-tight text-primary">
                {video.label}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {video.duration} sec, no sound
                </span>
              </span>
              <span className="mt-1.5 block text-sm leading-relaxed text-muted-foreground">
                {video.description}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
