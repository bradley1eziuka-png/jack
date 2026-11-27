import { PHOTOS, PROGRESS_PAIRS } from "@/lib/photos";
import { PhotoImg } from "./photo";
import { SectionHeading } from "./section-heading";

// Four strongest finished-work photos, plus verified same-room progress pairs.
// Cabinetry (About) and the laundry/basement shots (progress pairs) are shown
// in their own spots, so nothing appears twice on the page.
const GALLERY = [PHOTOS.kitchen, PHOTOS.showerWhite, PHOTOS.showerGray, PHOTOS.closet];

export function Gallery() {
  return (
    <section id="our-work" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Work"
          title="Explore Our Recent Projects"
          description="Photographs from kitchens, bathrooms, and storage projects completed for local homeowners."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {GALLERY.map((item) => (
            <figure
              key={item.src}
              className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)]"
            >
              <PhotoImg
                photo={item}
                sizes="(min-width: 1024px) 280px, 50vw"
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2 p-4 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 sm:p-5">
                <span className="h-px w-6 bg-accent" />
                <span className="text-sm font-semibold tracking-wide">{item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Same-room photos from earlier and later in a project. Different camera
            angles, so shown side by side rather than as a slider. */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Progress Photos"
            title="From Start to Finish"
            description="The same room, earlier and later in the project."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
            {PROGRESS_PAIRS.map((pair) => (
              <figure
                key={pair.title}
                className="rounded-2xl border border-border bg-card p-3 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)] sm:p-4"
              >
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[pair.before, pair.after].map((side, i) => (
                    <div key={side.label} className="relative overflow-hidden rounded-xl">
                      <PhotoImg
                        photo={side.photo}
                        sizes="(min-width: 1024px) 260px, 45vw"
                        className="aspect-[3/4] w-full object-cover"
                      />
                      <span
                        className={`absolute left-2 top-2 rounded-md px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] shadow-sm sm:left-3 sm:top-3 ${
                          i === 0
                            ? "bg-background/95 text-primary"
                            : "bg-brand text-brand-foreground"
                        }`}
                      >
                        {side.label}
                      </span>
                    </div>
                  ))}
                </div>
                <figcaption className="px-1 pb-1 pt-4 text-center font-display text-base font-semibold tracking-tight text-primary">
                  {pair.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Photos from Corridor Customs projects, some taken while work was underway
        </p>
      </div>
    </section>
  );
}
