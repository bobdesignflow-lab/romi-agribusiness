import { Film, MapPin, Play } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FARM_VIDEOS, type FarmVideoItem } from "@/lib/farmLife";

import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./Section";

export function FarmVideoGallery() {
  const [activeVideo, setActiveVideo] = useState<FarmVideoItem | null>(null);

  return (
    <section className="bg-secondary py-20 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Farm video gallery"
            title="Scenes from the field and the pens."
            lead="Structured video chapters for Nyandarua crop operations, Limuru livestock care and on-farm consultancy."
          />
          <p className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <Film className="size-3.5 text-gold" aria-hidden="true" />
            Ready for recorded ROMI farm videos — no stock footage substituted.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {FARM_VIDEOS.map((item, i) => (
            <Reveal key={item.id} delay={i * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card shadow-soft">
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  aria-label={`Open video: ${item.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-forest-deep text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <img
                    src={item.poster}
                    alt={item.posterAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-forest-deep/80 via-forest-deep/25 to-forest-deep/20 transition-opacity group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-forest-deep/85 px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-xs">
                    {item.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-primary-foreground/25 bg-forest-deep/75 px-3 py-1 text-[0.6875rem] font-medium tracking-wide text-primary-foreground/90 backdrop-blur-xs">
                    {item.videoSrc ? "Play video" : item.durationLabel}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-16 items-center justify-center rounded-full border border-gold/70 bg-forest-deep/80 text-gold shadow-lg backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                      {item.location}
                    </p>
                    <h3 className="mt-2 text-2xl leading-snug">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      <Dialog open={activeVideo !== null} onOpenChange={(open) => !open && setActiveVideo(null)}>
        <DialogContent className="sm:max-w-3xl">
          {activeVideo ? (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {activeVideo.category} · {activeVideo.location}
                </p>
                <DialogTitle className="font-display text-2xl font-normal sm:text-3xl">
                  {activeVideo.title}
                </DialogTitle>
                <DialogDescription>{activeVideo.description}</DialogDescription>
              </DialogHeader>

              {activeVideo.videoSrc ? (
                <video
                  key={activeVideo.id}
                  controls
                  autoPlay
                  playsInline
                  poster={activeVideo.poster}
                  className="aspect-video w-full rounded-sm bg-forest-deep object-cover"
                >
                  <source src={activeVideo.videoSrc} />
                </video>
              ) : (
                <div className="overflow-hidden rounded-sm border border-border bg-secondary">
                  <div className="relative aspect-video w-full overflow-hidden bg-forest-deep">
                    <img
                      src={activeVideo.poster}
                      alt={activeVideo.posterAlt}
                      className="h-full w-full object-cover opacity-75"
                    />
                    <div
                      className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/50 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                        Video upload pending
                      </p>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/85">
                        This gallery slot is wired for genuine ROMI farm video. Once your MP4 or
                        WebM recording is added to <code>src/lib/farmLife.ts</code>, it will play
                        directly here.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
