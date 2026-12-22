import { Quote } from "lucide-react";

import { SAMPLE_TESTIMONIALS, type Testimonial } from "@/lib/testimonials";

import { Reveal } from "./Reveal";
import { Container, Eyebrow } from "./Section";

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex w-[19rem] shrink-0 flex-col justify-between rounded-sm border border-gold/25 bg-card p-7 text-card-foreground shadow-soft sm:w-[22rem] lg:w-[24.5rem]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-testimonial-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-primary">
            {item.category}
          </span>
          <Quote className="size-4 shrink-0 text-gold" aria-hidden="true" />
        </div>
        <p className="mt-5 font-testimonial-sans text-[0.95rem] leading-relaxed text-foreground/85">
          “{item.quote}”
        </p>
      </div>
      <footer className="mt-6 border-t border-border/80 pt-4">
        <p className="font-testimonial-display text-xl font-semibold leading-tight text-foreground">
          {item.name}
        </p>
        <p className="mt-1 font-testimonial-sans text-xs font-medium tracking-wide text-muted-foreground">
          {item.location}
        </p>
      </footer>
    </article>
  );
}

export function TestimonialCarousel() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-forest-deep py-20 text-primary-foreground lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow className="font-testimonial-sans">What Farmers &amp; Our Clients Say</Eyebrow>
            <h2
              id="testimonials-heading"
              className="mt-5 font-testimonial-display text-4xl font-medium leading-[1.06] text-balance sm:text-5xl lg:text-[3.75rem]"
            >
              Trusted by Farmers. Valued by Our Clients.
            </h2>
            <p className="mt-6 font-testimonial-sans text-lg leading-relaxed text-primary-foreground/80">
              Building relationships through quality produce, practical farming knowledge and
              dependable service.
            </p>
            <p className="mt-3 font-testimonial-sans text-xs tracking-wide text-primary-foreground/60">
              Sample testimonials shown for illustration — not verified customer reviews.
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="testimonial-marquee-wrap relative mt-14 overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-forest-deep to-transparent sm:w-20 motion-reduce:hidden"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-forest-deep to-transparent sm:w-20 motion-reduce:hidden"
          aria-hidden="true"
        />

        <div className="testimonial-marquee flex w-max motion-reduce:px-6 lg:motion-reduce:px-10">
          <div className="flex shrink-0 gap-6 pr-6">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
          <div className="flex shrink-0 gap-6 pr-6 motion-reduce:hidden" aria-hidden="true">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <TestimonialCard key={`${item.id}-dup`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
