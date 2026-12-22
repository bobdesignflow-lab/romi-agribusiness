import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { FarmLifePreview } from "@/components/site/FarmLifePreview";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { CheckList, Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import { Split } from "@/components/site/Split";
import { TestimonialCarousel } from "@/components/site/TestimonialCarousel";
import { Button } from "@/components/ui/button";
import { productById } from "@/lib/catalogue";
import { IMG } from "@/lib/images";
import { BRAND } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ROMI Agribusiness | Rooted in Agriculture. Growing for Tomorrow." },
      {
        name: "description",
        content:
          "A diversified Kenyan agribusiness: crop farming in Nyandarua, livestock in Limuru, farm produce supply for homes and institutions, and farm consultancy.",
      },
      { property: "og:title", content: "ROMI Agribusiness" },
      {
        property: "og:description",
        content: "Rooted in Agriculture. Growing for Tomorrow. Farming, livestock, produce supply and farm consultancy in Kenya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const DIVISIONS = [
  {
    no: "01",
    title: "Crop Farming",
    place: "Nyandarua County",
    text: "Irish potatoes, maize, beans, vegetables and seasonal crops.",
    image: IMG.potatoes,
    to: "/farms",
  },
  {
    no: "02",
    title: "Livestock Farming",
    place: "Limuru, Kiambu County",
    text: "Poultry and eggs, sheep, goats and pigs.",
    image: IMG.sheep,
    to: "/farms",
  },
  {
    no: "03",
    title: "Produce & Supply",
    place: "Individual and wholesale",
    text: "Fresh farm produce and livestock products, including bulk and scheduled supply.",
    image: IMG.supply,
    to: "/products",
  },
  {
    no: "04",
    title: "Farm Consultancy",
    place: "Planning to management",
    text: "Practical guidance on establishing, running and growing a farm.",
    image: IMG.consultancy,
    to: "/consultancy",
  },
] as const;

const FEATURED = ["vegetables", "eggs", "irish-potatoes", "chicken"]
  .map((id) => productById(id))
  .filter((p) => p !== undefined);

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-forest-deep text-primary-foreground">
        <img
          src={IMG.hero}
          alt="Rows of flowering potato plants on highland farmland at sunrise"
          fetchPriority="high"
          className="hero-zoom absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/45 to-forest-deep/50"
          aria-hidden="true"
        />
        <Container className="pb-14 pt-40">
          <Eyebrow>Nyandarua · Limuru · Kenya</Eyebrow>
          <h1 className="mt-7 max-w-5xl text-[2.9rem] leading-[1.02] text-balance sm:text-7xl lg:text-[6.25rem]">
            Rooted in Agriculture. <em className="text-gold">Growing</em> for Tomorrow.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
            {BRAND.name} is a diversified Kenyan agribusiness in farming, livestock production,
            agricultural produce supply and farm consultancy.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="xl">
              <Link to="/products">
                Explore our produce <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-primary-foreground/20 pt-6 text-sm tracking-wide text-primary-foreground/80 lg:grid-cols-4">
            {DIVISIONS.map((d) => (
              <li key={d.no} className="flex gap-3">
                <span className="font-display text-gold">{d.no}</span>
                {d.title}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Who we are</Eyebrow>
            <p className="mt-6 font-display text-3xl leading-[1.25] text-balance sm:text-4xl lg:text-[2.75rem]">
              We grow crops in Nyandarua, raise livestock in Limuru, and supply what we produce to
              homes, businesses and institutions.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:pt-12">
            <p className="text-lg leading-relaxed text-muted-foreground">
              ROMI was founded by Robert and Milkah, and carries both their names. It brings farming,
              livestock, supply and consultancy together under one business, so that the people we
              serve deal with the farm itself.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 border-b border-gold pb-1 text-sm font-semibold uppercase tracking-[0.18em] text-primary transition-colors hover:text-gold"
            >
              Our story <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-20 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Four divisions, one agribusiness."
              lead="Each part of ROMI supports the others: what we grow and raise, we supply; what we learn, we share."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {DIVISIONS.map((d, i) => (
              <Reveal key={d.no} delay={i * 90}>
                <Link
                  to={d.to}
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-sm bg-forest-deep p-7 text-primary-foreground"
                >
                  <img
                    src={d.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/70 to-forest-deep/20"
                    aria-hidden="true"
                  />
                  <span className="absolute left-7 top-6 font-display text-xl text-gold">{d.no}</span>
                  <div className="relative">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                      {d.place}
                    </p>
                    <h3 className="mt-3 text-3xl">{d.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">{d.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                      Learn more
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured produce"
              title="From our farms to your table."
              lead="A selection of what we supply. Enquire on any product for individual or wholesale orders."
            />
            <Button asChild variant="outline" size="lg">
              <Link to="/products">
                View all products <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURED.map((p, i) => (
              <Reveal key={p.id} delay={i * 90} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              onDark
              eyebrow="Farming operations"
              title="Two locations, each chosen for what it does best."
              lead="Our crops and our livestock are farmed separately, in the counties best suited to each."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {[
              {
                image: IMG.maize,
                alt: "Maize field in the Kenyan highlands",
                place: "Nyandarua County",
                title: "Crop farming",
                items: ["Irish potatoes", "Maize", "Beans", "Vegetables and seasonal crops"],
              },
              {
                image: IMG.limuru,
                alt: "Livestock sheds and paddocks in the Limuru highlands",
                place: "Limuru, Kiambu County",
                title: "Livestock farming",
                items: ["Poultry: layers, broilers, chickens and eggs", "Sheep", "Goats", "Pigs"],
              },
            ].map((loc, i) => (
              <Reveal key={loc.place} delay={i * 120}>
                <img
                  src={loc.image}
                  alt={loc.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-sm object-cover"
                />
                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                  {loc.place}
                </p>
                <h3 className="mt-3 text-4xl">{loc.title}</h3>
                <div className="mt-6">
                  <CheckList onDark items={loc.items} />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Button asChild variant="onDark" size="xl">
              <Link to="/farms">
                Visit our farms page <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </section>

      <Split image={IMG.consultancy} alt="Two farmers discussing crops in a vegetable field">
        <SectionHeading
          eyebrow="Farm consultancy"
          title="Guidance from people who farm."
          lead="We advise on the same crops and livestock we work with every day, from first plans to day-to-day management."
        />
        <div className="mt-8">
          <CheckList
            items={[
              "Farm establishment and planning",
              "Crop production guidance",
              "Poultry, sheep, goat and pig farming guidance",
              "Farm management and agricultural training",
            ]}
          />
        </div>
        <Button asChild size="xl" className="mt-10">
          <Link to="/consultancy">
            Request a consultation <ArrowRight />
          </Link>
        </Button>
      </Split>

      <TestimonialCarousel />

      <Split
        reverse
        className="bg-secondary"
        image={IMG.institutional}
        alt="Crates of vegetables and trays of eggs in an institutional kitchen store"
      >
        <SectionHeading
          eyebrow="Institutional supply"
          title="Dependable supply for schools, hotels and businesses."
          lead="We take bulk orders and scheduled supply enquiries for fresh farm produce and livestock products."
        />
        <div className="mt-8">
          <CheckList
            items={[
              "Supply to schools, hotels, businesses and institutions",
              "Bulk orders and scheduled supply",
              "Quotations prepared for your requirements",
            ]}
          />
        </div>
        <Button asChild size="xl" className="mt-10">
          <Link to="/institutional-supply">
            Request a quotation <ArrowRight />
          </Link>
        </Button>
      </Split>

      <FarmLifePreview />

      <CtaBand />
    </>
  );
}
