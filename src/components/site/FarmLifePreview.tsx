import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FARM_PREVIEW_PHOTOS } from "@/lib/farmLife";

import { Reveal } from "./Reveal";
import { Container, SectionHeading } from "./Section";

export function FarmLifePreview() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Life on our farms"
            title="Inside Nyandarua and Limuru."
            lead="A closer look at the daily rhythms of our crop fields, livestock pens and harvest mornings across both counties."
          />
          <Button asChild size="xl">
            <Link to="/life-on-our-farms">
              Explore Life on Our Farms <ArrowRight />
            </Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FARM_PREVIEW_PHOTOS.map((photo, i) => (
            <Reveal key={photo.id} delay={i * 80}>
              <Link to="/life-on-our-farms" className="group block">
                <figure>
                  <div className="overflow-hidden rounded-sm bg-forest-deep">
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold">
                      {photo.location}
                    </p>
                    <h3 className="mt-1.5 text-xl transition-colors group-hover:text-primary">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {photo.caption}
                    </p>
                  </figcaption>
                </figure>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
