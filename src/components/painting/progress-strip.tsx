import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { PhotoImg } from "./photo";

// Same-space photographs in order of progress, shown side by side. The camera
// angle differs between shots, so this is a labelled strip, not a slider. Only
// a completed project's last stage gets the "result" colour; an in-progress
// project never looks finished.
export function ProgressStrip({ project, className }: { project: Project; className?: string }) {
  const stages = project.stages;
  if (!stages || stages.length < 2) return null;
  const cols = stages.length >= 4 ? "lg:grid-cols-4" : stages.length === 3 ? "lg:grid-cols-3" : "";
  const narrow = stages.length === 2 ? "mx-auto max-w-2xl" : "";
  return (
    <figure
      className={cn(
        "rounded-2xl border border-border bg-card p-3 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)] sm:p-4",
        narrow,
        className,
      )}
    >
      <ol className={cn("grid grid-cols-2 gap-3 sm:gap-4", cols)}>
        {stages.map((stage, i) => {
          const isResult = project.status === "completed" && i === stages.length - 1;
          return (
            <li key={stage.photo.src} className="relative overflow-hidden rounded-xl">
              <PhotoImg
                photo={stage.photo}
                alt={stage.photo.alt}
                sizes="(min-width: 1024px) 270px, 45vw"
                className="aspect-[4/5] w-full object-cover"
              />
              <span
                className={cn(
                  "absolute left-2 top-2 rounded-md px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.1em] shadow-sm sm:left-3 sm:top-3",
                  isResult ? "bg-brand text-brand-foreground" : "bg-background/95 text-primary",
                )}
              >
                <span className="sr-only">Stage {i + 1}: </span>
                {stage.label}
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption className="px-1 pb-1 pt-4 text-center">
        <span className="font-display text-base font-semibold tracking-tight text-primary">
          {project.title}
        </span>
        {project.status === "in-progress" && (
          <span className="mt-0.5 block text-xs text-muted-foreground">
            Photographed while the work was underway
          </span>
        )}
      </figcaption>
    </figure>
  );
}
