import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, Eyebrow, SectionHeading } from "@/components/site/Section";
import { Split } from "@/components/site/Split";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Us",
      "The story, mission, vision and values of ROMI Agribusiness, a Kenyan agribusiness founded by Robert and Milkah.",
    ),
  component: About,
});

const VALUES = [
  { title: "Integrity", text: "We say what we can supply and we deliver what we say." },
  { title: "Quality", text: "We care for our soil, crops and animals so that what leaves the farm is worth buying." },
  { title: "Stewardship", text: "We farm with tomorrow in mind, looking after the land that sustains us." },
  { title: "Growth", text: "We keep learning, improving and sharing what we know with other farmers." },
] as const;

function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A farming business built by two people, for the long term."
        lead="ROMI Agribusiness is a growing Kenyan agribusiness in farming, livestock production, produce supply and farm consultancy."
        image={IMG.maize}
        alt="Maize field in the Kenyan highlands in afternoon light"
      />

      <Split image={IMG.vegetables} alt="Freshly picked vegetables in a wooden crate beside a field">
        <SectionHeading eyebrow="Our story" title="Robert and Milkah. ROMI." />
        <div className="mt-6 grid gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            ROMI takes its name from its founders, Robert and Milkah. What they share is a belief
            that agriculture, done properly, is a serious business and a lasting one.
          </p>
          <p>
            Today ROMI farms crops in Nyandarua County and raises poultry, sheep, goats and pigs in
            Limuru, Kiambu County. We supply what we produce to individuals, wholesalers and
            institutions, and we offer consultancy to people establishing and running farms of their
            own.
          </p>
        </div>
      </Split>

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Our mission</Eyebrow>
            <p className="mt-6 font-display text-3xl leading-[1.25] text-balance sm:text-4xl">
              To produce and supply quality crops and livestock, and to help other farmers build
              productive farms.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Our vision</Eyebrow>
            <p className="mt-6 font-display text-3xl leading-[1.25] text-balance sm:text-4xl">
              To be a trusted Kenyan agribusiness, rooted in agriculture and growing for tomorrow.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Our values" title="What we hold ourselves to." />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="border-t border-gold pt-6">
                <span className="font-display text-lg text-gold">0{i + 1}</span>
                <h3 className="mt-3 text-3xl">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
