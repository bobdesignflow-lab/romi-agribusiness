import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, GraduationCap, PawPrint, Sprout, Tractor } from "lucide-react";

import { ContactLines } from "@/components/site/ContactLines";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CheckList, Container, SectionHeading } from "@/components/site/Section";
import { Split } from "@/components/site/Split";
import type { EnquiryField } from "@/lib/enquiry";
import { IMG } from "@/lib/images";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/consultancy")({
  head: () =>
    pageHead(
      "Farm Consultancy",
      "Farm consultancy from ROMI Agribusiness: farm establishment and planning, crop production, poultry, sheep, goat and pig farming guidance, farm management and training.",
    ),
  component: Consultancy,
});

const SERVICES = [
  { icon: ClipboardList, title: "Farm establishment & planning", text: "Help setting up a new farm or enterprise: what to produce, how to lay it out and what to prepare for." },
  { icon: Sprout, title: "Crop production guidance", text: "Practical guidance on growing potatoes, maize, beans and vegetables." },
  { icon: PawPrint, title: "Livestock farming guidance", text: "Guidance on keeping poultry, sheep, goats and pigs." },
  { icon: Tractor, title: "Farm management", text: "Support with the day-to-day running and organisation of a working farm." },
  { icon: GraduationCap, title: "Agricultural training", text: "Training for farmers and farm teams." },
] as const;

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Not sure yet"] as const;

const FIELDS: readonly EnquiryField[] = [
  { name: "name", label: "Your name", kind: "text", required: true },
  { name: "phone", label: "Phone number", kind: "tel", required: true },
  { name: "email", label: "Email", kind: "email" },
  { name: "location", label: "Farm location", kind: "text", placeholder: "County or town" },
  { name: "service", label: "Service needed", kind: "select", required: true, options: SERVICE_OPTIONS, wide: true },
  { name: "message", label: "Tell us about your farm or plans", kind: "textarea", required: true },
];

function Consultancy() {
  return (
    <>
      <PageHero
        eyebrow="Farm consultancy"
        title="Practical advice from a working farm."
        lead="We help people establish, run and improve their farms, drawing on the crops and livestock we work with ourselves."
        image={IMG.consultancy}
        alt="Two farmers looking at plants together in a vegetable field"
      />

      <section className="py-20 lg:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Where we can help."
              lead="Choose one area or tell us where you are starting from, and we will advise from there."
            />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 70} className="h-full bg-card">
                <div className="h-full p-8 lg:p-10">
                  <s.icon className="size-8 text-gold" strokeWidth={1.25} />
                  <h3 className="mt-6 text-2xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
            <div className="flex h-full items-end bg-primary p-8 text-primary-foreground lg:p-10">
              <p className="font-display text-2xl leading-snug">
                Not sure which you need? Tell us about your farm and we will guide you.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Split
        className="bg-secondary"
        reverse
        image={IMG.poultry}
        alt="Layer hens in a clean, well-lit poultry house"
      >
        <SectionHeading
          eyebrow="Our expertise"
          title="We advise on what we do."
          lead="Our guidance comes from running our own crop farm in Nyandarua and livestock farm in Limuru."
        />
        <div className="mt-8">
          <CheckList
            items={[
              "Irish potatoes, maize, beans and vegetables",
              "Layers, broilers and egg production",
              "Sheep and goat farming",
              "Pig farming",
            ]}
          />
        </div>
      </Split>

      <section id="request" className="scroll-mt-20 py-20 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Request a consultation"
              title="Tell us about your farm."
              lead="Share a few details and we will get back to you to arrange a consultation. Or reach us directly:"
            />
            <div className="mt-10">
              <ContactLines />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-secondary p-6 sm:p-10">
              <EnquiryForm title="Consultation request" fields={FIELDS} submitLabel="Request consultation" />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
