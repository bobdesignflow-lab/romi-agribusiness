import { createFileRoute } from "@tanstack/react-router";
import { Building2, Hotel, Landmark, School } from "lucide-react";

import { ContactLines } from "@/components/site/ContactLines";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CheckList, Container, SectionHeading } from "@/components/site/Section";
import { Split } from "@/components/site/Split";
import type { EnquiryField } from "@/lib/enquiry";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/institutional-supply")({
  head: () =>
    pageHead(
      "Institutional Supply",
      "Bulk and scheduled supply of fresh farm produce and livestock products for schools, hotels, businesses and institutions. Request a quotation from ROMI Agribusiness.",
    ),
  component: Institutional,
});

const WHO = [
  { icon: School, title: "Schools" },
  { icon: Hotel, title: "Hotels" },
  { icon: Building2, title: "Businesses" },
  { icon: Landmark, title: "Institutions" },
] as const;

const STEPS = [
  { title: "Tell us what you need", text: "Send your product list, quantities and how often you need supply." },
  { title: "Receive a quotation", text: "We confirm what we can supply and prepare a quotation for you." },
  { title: "Agree your schedule", text: "We agree a one-off bulk order or a regular supply schedule with you." },
] as const;

const FIELDS: readonly EnquiryField[] = [
  { name: "institution", label: "Institution name", kind: "text", required: true },
  { name: "type", label: "Type of institution", kind: "select", required: true, options: ["School", "Hotel or restaurant", "Business", "Other institution"] },
  { name: "contact", label: "Contact person", kind: "text", required: true },
  { name: "phone", label: "Phone number", kind: "tel", required: true },
  { name: "email", label: "Email", kind: "email" },
  { name: "location", label: "Delivery location", kind: "text", required: true, placeholder: "Town or county" },
  { name: "products", label: "Products and quantities needed", kind: "textarea", required: true, placeholder: "e.g. 30 trays of eggs, 10 bags of potatoes" },
  { name: "frequency", label: "How often", kind: "select", required: true, options: ["One-off order", "Weekly", "Every two weeks", "Monthly", "Not sure yet"], wide: true },
  { name: "notes", label: "Additional notes", kind: "textarea" },
];

function Institutional() {
  return (
    <>
      <PageHero
        eyebrow="Institutional supply"
        title="Farm supply for kitchens that feed many."
        lead="Bulk orders and scheduled supply of fresh farm produce and livestock products for schools, hotels, businesses and institutions."
        image={IMG.institutional}
        alt="Crates of vegetables and trays of eggs in an institutional kitchen store"
      />

      <section className="py-20 lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Who we supply" title="Built for organisations that buy in volume." />
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4">
            {WHO.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="bg-card">
                <div className="p-8 lg:p-10">
                  <w.icon className="size-9 text-gold" strokeWidth={1.25} />
                  <h3 className="mt-6 text-2xl sm:text-3xl">{w.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Split className="bg-secondary" image={IMG.eggs} alt="Trays of fresh brown eggs stacked on a table">
        <SectionHeading
          eyebrow="What we supply"
          title="Straight from our own farms."
          lead="Institutional orders are supplied from our crop farm in Nyandarua and our livestock farm in Limuru."
        />
        <div className="mt-8">
          <CheckList
            items={[
              "Fresh vegetables, Irish potatoes, maize and beans",
              "Eggs and chicken",
              "Sheep, goats and pigs",
              "Bulk orders and scheduled supply",
            ]}
          />
        </div>
      </Split>

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading onDark eyebrow="How it works" title="From enquiry to regular supply." />
          </Reveal>
          <ol className="mt-14 grid gap-10 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <li className="border-t border-gold/60 pt-6">
                  <span className="font-display text-5xl text-gold">0{i + 1}</span>
                  <h3 className="mt-5 text-3xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-primary-foreground/75">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="quote" className="scroll-mt-20 py-20 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Request a quotation"
              title="Tell us what your institution needs."
              lead="Give us your requirements and we will come back to you with a quotation. Prefer to talk it through?"
            />
            <div className="mt-10">
              <ContactLines />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-secondary p-6 sm:p-10">
              <EnquiryForm title="Bulk quotation request" fields={FIELDS} submitLabel="Request quotation" />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
