import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { ContactLines } from "@/components/site/ContactLines";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeading } from "@/components/site/Section";
import type { EnquiryField } from "@/lib/enquiry";
import { IMG } from "@/lib/images";
import { LOCATIONS, pageHead } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Us",
      "Call or WhatsApp ROMI Agribusiness on 0713 911 222 or 0729 476 345, or send an enquiry about produce, bulk supply or farm consultancy.",
    ),
  component: Contact,
});

const FIELDS: readonly EnquiryField[] = [
  { name: "name", label: "Your name", kind: "text", required: true },
  { name: "phone", label: "Phone number", kind: "tel", required: true },
  { name: "email", label: "Email", kind: "email" },
  {
    name: "subject",
    label: "What is this about",
    kind: "select",
    required: true,
    options: ["Product order or enquiry", "Bulk or institutional supply", "Farm consultancy", "Something else"],
  },
  { name: "message", label: "Your message", kind: "textarea", required: true },
];

const LOCATION_IMAGES = [IMG.potatoes, IMG.goats] as const;

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Speak to the farm."
        lead="Call, WhatsApp or send an enquiry about produce, bulk supply or consultancy."
        image={IMG.sheep}
        alt="Sheep grazing on green pasture in the Limuru highlands"
      />

      <section className="py-20 lg:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Call or WhatsApp"
              title="Two lines, both open to you."
              lead="Reach us on either number by phone call or WhatsApp."
            />
            <div className="mt-10">
              <ContactLines />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-lg border border-border bg-secondary p-6 sm:p-10">
              <h2 className="text-3xl sm:text-4xl">Send an enquiry</h2>
              <p className="mt-3 text-muted-foreground">
                Fill in your details and choose which of our numbers to send it to.
              </p>
              <div className="mt-8">
                <EnquiryForm title="General enquiry" fields={FIELDS} submitLabel="Send enquiry" />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-forest-deep py-20 text-primary-foreground lg:py-28">
        <Container>
          <Reveal>
            <SectionHeading onDark eyebrow="Farm locations" title="Where we farm." />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {LOCATIONS.map((l, i) => (
              <Reveal key={l.name} delay={i * 120}>
                <article className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-sm p-8">
                  <img
                    src={LOCATION_IMAGES[i]}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/55 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                      <MapPin className="size-4" />
                      {l.role}
                    </p>
                    <h3 className="mt-3 text-4xl">{l.name}</h3>
                    <p className="mt-3 text-primary-foreground/80">{l.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
