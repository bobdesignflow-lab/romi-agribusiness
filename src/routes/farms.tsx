import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/farms")({
  head: () =>
    pageHead(
      "Our Farms",
      "ROMI's crop farm in Nyandarua County and livestock farm in Limuru, Kiambu County: potatoes, maize, beans, vegetables, poultry, sheep, goats and pigs.",
    ),
  component: Farms,
});

type Item = { name: string; text: string; image: string; alt: string };

const CROPS: Item[] = [
  { name: "Irish potatoes", text: "A staple of the Nyandarua highlands and of our crop farm.", image: IMG.potatoes, alt: "Freshly harvested Irish potatoes in a basket" },
  { name: "Maize", text: "Grown on our Nyandarua fields.", image: IMG.maize, alt: "Maize plants with ripening cobs" },
  { name: "Beans", text: "Grown alongside our other field crops.", image: IMG.beans, alt: "Dried speckled beans in a woven tray" },
  { name: "Vegetables & seasonal crops", text: "Fresh vegetables and other crops through the seasons.", image: IMG.vegetables, alt: "Crate of fresh cabbages, kale and carrots" },
];

const LIVESTOCK: Item[] = [
  { name: "Poultry", text: "Layers, broilers and chickens, and the eggs they produce.", image: IMG.poultry, alt: "Brown layer hens in a clean poultry house" },
  { name: "Sheep", text: "Sheep reared on highland pasture.", image: IMG.sheep, alt: "Sheep grazing on green highland pasture" },
  { name: "Goats", text: "Goats reared on our Limuru farm.", image: IMG.goats, alt: "Goats in a raised timber pen" },
  { name: "Pigs", text: "Pigs reared on our Limuru farm.", image: IMG.pigs, alt: "Pigs in a clean pen with straw bedding" },
];

function Operation({
  id,
  no,
  eyebrow,
  title,
  place,
  lead,
  items,
  dark = false,
}: {
  id: string;
  no: string;
  eyebrow: string;
  title: string;
  place: string;
  lead: string;
  items: Item[];
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-20 lg:py-32", dark && "bg-forest-deep text-primary-foreground")}
    >
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading onDark={dark} eyebrow={eyebrow} title={title} lead={lead} />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="font-display text-7xl text-gold/70 lg:text-8xl">{no}</span>
            <p className="mt-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] lg:justify-end">
              <MapPin className="size-4 text-gold" />
              {place}
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.name} delay={(i % 2) * 120} className={cn(i % 2 === 1 && "sm:mt-16")}>
              <figure>
                <div className="overflow-hidden rounded-sm">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
                  />
                </div>
                <figcaption className="mt-5">
                  <h3 className="text-3xl">{item.name}</h3>
                  <p className={cn("mt-2 leading-relaxed", dark ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    {item.text}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Farms() {
  return (
    <>
      <PageHero
        eyebrow="Our farms"
        title="Crops in Nyandarua. Livestock in Limuru."
        lead="ROMI runs two separate farming operations, each in the county suited to it."
        image={IMG.limuru}
        alt="Livestock sheds and green paddocks in the misty Limuru highlands"
      />
      <Operation
        id="crops"
        no="01"
        eyebrow="Crop farming"
        title="Our crop farm in Nyandarua County."
        place="Nyandarua County"
        lead="Nyandarua's cool highland climate and fertile soil suit the field crops and vegetables we grow."
        items={CROPS}
      />
      <Operation
        dark
        id="livestock"
        no="02"
        eyebrow="Livestock farming"
        title="Our livestock farm in Limuru."
        place="Limuru, Kiambu County"
        lead="In Limuru we keep poultry, sheep, goats and pigs."
        items={LIVESTOCK}
      />
      <section className="bg-secondary py-16">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-2xl font-display text-3xl leading-snug">
            See what is available from both farms today.
          </p>
          <Button asChild size="xl">
            <Link to="/products">
              Products & produce <ArrowRight />
            </Link>
          </Button>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
