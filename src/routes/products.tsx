import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { AvailabilityBadge, ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/lib/catalogue";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/products")({
  head: () =>
    pageHead(
      "Products & Produce",
      "Fresh farm produce and livestock products from ROMI Agribusiness: vegetables, potatoes, maize, beans, eggs, chicken, sheep, goats and pigs. Individual and wholesale supply.",
    ),
  component: Products,
});

function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products & produce"
        title="Fresh from our farms."
        lead="Farm produce and livestock products for individual and wholesale supply. Enquire on any product to place an order."
        image={IMG.supply}
        alt="Crates of fresh vegetables at a farm packing shed"
      />

      <div className="sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          <nav aria-label="Product categories" className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full border border-input px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {c.name}
              </a>
            ))}
          </nav>
          <AvailabilityBadge availability="available" />
        </Container>
      </div>

      {CATEGORIES.map((category, ci) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-40 py-16 lg:py-24 ${ci % 2 === 1 ? "bg-secondary" : ""}`}
        >
          <Container>
            <Reveal>
              <Eyebrow>{category.intro}</Eyebrow>
              <h2 className="mt-5 text-4xl sm:text-5xl">{category.name}</h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {category.products.map((p, i) => (
                <Reveal key={p.id} delay={i * 80} className="h-full">
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <Reveal>
            <Eyebrow>Bulk & scheduled supply</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.1] text-balance sm:text-5xl">
              Buying for a school, hotel, business or institution?
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/75">
              Tell us what you need and how often, and we will prepare a quotation.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:justify-self-end">
            <Button asChild variant="gold" size="xl">
              <Link to="/institutional-supply">
                Request a bulk quotation <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
