import type { ReactNode } from "react";

import { Container, Eyebrow } from "./Section";

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  alt,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-forest-deep pb-16 pt-40 text-primary-foreground md:min-h-[36rem] md:pb-24">
      <img
        src={image}
        alt={alt}
        fetchPriority="high"
        className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/60 to-forest-deep/45"
        aria-hidden="true"
      />
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.04] text-balance sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{lead}</p>
      </Container>
    </section>
  );
}
