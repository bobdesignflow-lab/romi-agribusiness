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
      "About ROMI Agribusiness: rooted in agriculture and growing for tomorrow. Founded by Robert and Milkah with crop farming in Nyandarua, livestock in Limuru, produce supply and farm consultancy.",
    ),
  component: About,
});

const VALUES = [
  {
    title: "Integrity",
    text: "Conducting our business with honesty and accountability.",
  },
  {
    title: "Quality",
    text: "Striving for quality in our farming operations and produce.",
  },
  {
    title: "Growth",
    text: "Continuously learning, improving and expanding our agricultural activities.",
  },
  {
    title: "Reliability",
    text: "Building dependable relationships with customers and partners.",
  },
  {
    title: "Sustainability",
    text: "Encouraging responsible agricultural practices for the future.",
  },
] as const;

function About() {
  return (
    <>
      <PageHero
        eyebrow="About ROMI Agribusiness"
        title="Rooted in Agriculture. Growing for Tomorrow."
        lead="ROMI Agribusiness is a Kenyan agricultural enterprise built around a shared vision of growth, opportunity and sustainable agricultural development."
        image={IMG.maize}
        alt="Maize field in the Kenyan highlands in afternoon light"
      />

      <Split
        image={IMG.vegetables}
        alt="Freshly picked vegetables in a wooden crate beside a field"
      >
        <SectionHeading eyebrow="Our story" title="Robert and Milkah. ROMI." />
        <div className="mt-6 grid gap-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            The name ROMI represents Robert and Milkah, whose partnership forms the foundation of
            the business. Together, they are building an agribusiness focused on crop production,
            livestock farming, agricultural produce supply and practical farm consultancy.
          </p>
          <p>
            Our farming operations span different locations, with crop production based in Nyandarua
            County and livestock farming in Limuru, Kiambu County. Our livestock activities include
            poultry, sheep, goats and pig farming.
          </p>
          <p>
            Beyond our own farming operations, we aim to connect quality agricultural production
            with the people and businesses that depend on it. Through produce supply and
            agricultural consultancy, we seek to support individuals, farmers, businesses and
            institutions with practical agricultural solutions.
          </p>
          <p>
            At ROMI Agribusiness, we believe agriculture is more than production. It is about
            creating value, building relationships, embracing opportunities and contributing to a
            stronger agricultural future.
          </p>
        </div>
      </Split>

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow>Our Vision</Eyebrow>
            <p className="mt-6 font-display text-2xl leading-[1.35] text-balance sm:text-3xl">
              To grow into a trusted and recognised agribusiness, contributing to agricultural
              development through responsible farming, reliable produce supply and practical
              agricultural solutions.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Our Mission</Eyebrow>
            <p className="mt-6 font-display text-2xl leading-[1.35] text-balance sm:text-3xl">
              To engage in productive farming, provide quality agricultural produce and offer
              practical farming knowledge and support that create value for our customers and the
              wider agricultural community.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Our Values" title="What we hold ourselves to." />
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
