import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { useState } from "react";

import { CtaBand } from "@/components/site/CtaBand";
import { FarmVideoGallery } from "@/components/site/FarmVideoGallery";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FARM_GALLERY,
  LIMURU_STORIES,
  NYANDARUA_STORIES,
  type FarmPhotoItem,
  type FarmStory,
} from "@/lib/farmLife";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/life-on-our-farms")({
  head: () =>
    pageHead(
      "Life on Our Farms",
      "Documentary stories, farm videos and photographs from ROMI Agribusiness crop fields in Nyandarua County and livestock pens in Limuru, Kiambu County.",
    ),
  component: LifeOnOurFarms,
});

function StoryChapter({
  no,
  eyebrow,
  title,
  lead,
  place,
  stories,
  onDark = false,
}: {
  no: string;
  eyebrow: string;
  title: string;
  lead: string;
  place: string;
  stories: readonly FarmStory[];
  onDark?: boolean;
}) {
  return (
    <section className={cn("py-20 lg:py-32", onDark && "bg-forest-deep text-primary-foreground")}>
      <Container>
        <Reveal className="grid gap-8 border-b border-current/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading onDark={onDark} eyebrow={eyebrow} title={title} lead={lead} />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="font-display text-7xl text-gold/75 lg:text-8xl">{no}</span>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] lg:justify-end">
              <MapPin className="size-4 text-gold" aria-hidden="true" />
              {place}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:gap-24">
          {stories.map((story, i) => {
            const reverse = i % 2 === 1;
            return (
              <Reveal key={story.id}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={cn("lg:col-span-7", reverse && "lg:order-2")}>
                    <div className="overflow-hidden rounded-sm bg-forest-deep">
                      <img
                        src={story.image}
                        alt={story.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className={cn("lg:col-span-5", reverse ? "lg:pr-6" : "lg:pl-6")}>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                      {story.tag}
                    </p>
                    <h3 className="mt-4 text-3xl leading-[1.15] text-balance sm:text-4xl">
                      {story.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-5 text-base leading-relaxed sm:text-lg",
                        onDark ? "text-primary-foreground/80" : "text-muted-foreground",
                      )}
                    >
                      {story.story}
                    </p>
                    <p
                      className={cn(
                        "mt-6 border-l-2 border-gold pl-4 text-sm leading-relaxed",
                        onDark ? "text-primary-foreground/70" : "text-foreground/75",
                      )}
                    >
                      {story.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function LifeOnOurFarms() {
  const [selectedPhoto, setSelectedPhoto] = useState<FarmPhotoItem | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Life on our farms"
        title="Field mornings, highland soil, and daily care."
        lead="A documentary look across our two farming locations: crop fields in Nyandarua County and livestock operations in Limuru, Kiambu County."
        image={IMG.hero}
        alt="Rows of flowering potato plants on highland farmland at sunrise"
      />

      <section className="border-b border-border/70 py-14 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Two Kenyan highlands</Eyebrow>
            <p className="mt-5 font-display text-3xl leading-[1.25] text-balance sm:text-4xl">
              Every bag of potatoes, tray of eggs and healthy animal begins with quiet, consistent
              work on the land.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              We run our crop and livestock farms separately so each operation gets the climate,
              housing and daily attention it requires.
            </p>
          </Reveal>
        </Container>
      </section>

      <StoryChapter
        no="01"
        eyebrow="Crop farming stories"
        title="Growing across the seasons in Nyandarua."
        lead="Deep highland soil, cool nights and careful timing shape how we plant, tend and harvest our crops."
        place="Nyandarua County"
        stories={NYANDARUA_STORIES}
      />

      <StoryChapter
        onDark
        no="02"
        eyebrow="Livestock farming stories"
        title="Daily stewardship in Limuru."
        lead="From early egg collection to rotational grazing and warm straw bedding, each unit follows clear routines."
        place="Limuru, Kiambu County"
        stories={LIMURU_STORIES}
      />

      <FarmVideoGallery />

      <section className="py-20 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Photographic gallery"
              title="Moments across both farms."
              lead="Select any photograph to view a larger frame and notes from the activity."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-12">
            {FARM_GALLERY.map((photo, i) => {
              const wide = i % 4 === 0 || i % 4 === 3;
              return (
                <Reveal
                  key={photo.id}
                  delay={(i % 3) * 80}
                  className={cn(wide ? "md:col-span-7" : "md:col-span-5")}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <figure>
                      <div className="overflow-hidden rounded-sm bg-forest-deep">
                        <img
                          src={photo.image}
                          alt={photo.alt}
                          loading="lazy"
                          className={cn(
                            "w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105",
                            wide ? "aspect-[16/10]" : "aspect-[4/3] md:aspect-[16/14]",
                          )}
                        />
                      </div>
                      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h3 className="text-2xl transition-colors group-hover:text-primary">
                            {photo.title}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">{photo.caption}</p>
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                          {photo.location}
                        </span>
                      </figcaption>
                    </figure>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => !open && setSelectedPhoto(null)}
      >
        <DialogContent className="sm:max-w-3xl">
          {selectedPhoto ? (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                  {selectedPhoto.location}
                </p>
                <DialogTitle className="font-display text-2xl font-normal sm:text-3xl">
                  {selectedPhoto.title}
                </DialogTitle>
                <DialogDescription>{selectedPhoto.caption}</DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-sm bg-forest-deep">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.alt}
                  className="max-h-[70vh] w-full object-cover"
                />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <CtaBand
        title="Want to visit, order produce, or book farm consultancy?"
        text="Speak directly with our team about crop harvests from Nyandarua, livestock from Limuru, scheduled bulk supply or practical farm advisory."
      />
    </>
  );
}
