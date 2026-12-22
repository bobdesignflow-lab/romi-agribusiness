import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ContactLines } from "@/components/site/ContactLines";
import { CtaBand } from "@/components/site/CtaBand";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { AvailabilityBadge, ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow } from "@/components/site/Section";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { CATEGORIES, generalProductWhatsappUrl } from "@/lib/catalogue";
import { PRODUCT_ENQUIRY_FIELDS } from "@/lib/enquiry";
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
        lead="Farm produce and livestock products for individual and wholesale supply. Enquire on WhatsApp for current availability, pricing and supply options."
        image={IMG.supply}
        alt="Crates of fresh vegetables at a farm packing shed"
      />

      <div className="sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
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
            <a
              href="#general-enquiry"
              className="rounded-full border border-gold/60 bg-gold/15 px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
            >
              Bulk &amp; Multi-Product Enquiry
            </a>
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

      <section
        id="general-enquiry"
        className="scroll-mt-36 bg-forest-deep py-20 text-primary-foreground lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Produce &amp; product enquiry</Eyebrow>
            <h2 className="mt-5 text-4xl leading-[1.1] text-balance sm:text-5xl">
              Ordering multiple products or buying in bulk?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/75">
              Fill in your order details to prepare a complete WhatsApp enquiry, or reach out
              directly for mixed orders, wholesale quantities and scheduled institutional supply.
              Pricing and current availability are confirmed on enquiry.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="xl">
                <a
                  href={generalProductWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp about bulk orders or multiple products"
                >
                  <WhatsAppIcon className="size-4" />
                  Quick WhatsApp enquiry
                </a>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <Link to="/institutional-supply">
                  Institutional supply <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-10">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Call or WhatsApp directly
              </p>
              <ContactLines onDark />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-lg border border-primary-foreground/15 bg-secondary p-6 text-foreground sm:p-10">
              <h3 className="text-3xl sm:text-4xl">Produce &amp; Product Enquiry</h3>
              <p className="mt-2 text-muted-foreground">
                Tell us what you need and we will confirm current availability, pricing and supply
                options via WhatsApp.
              </p>
              <div className="mt-8">
                <EnquiryForm
                  title="Produce & Product Enquiry"
                  fields={PRODUCT_ENQUIRY_FIELDS}
                  submitLabel="Send product enquiry"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
