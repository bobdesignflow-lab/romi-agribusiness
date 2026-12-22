import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ContactLines } from "./ContactLines";
import { Reveal } from "./Reveal";
import { Container, Eyebrow } from "./Section";

export function CtaBand({
  title = "Let's talk about what you need from the farm.",
  text = "Order produce, request a bulk quotation or book a farm consultation. Call, WhatsApp or send us an enquiry.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-primary py-20 text-primary-foreground lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>Get in touch</Eyebrow>
          <h2 className="mt-5 text-4xl leading-[1.08] text-balance sm:text-5xl">{title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-foreground/75">{text}</p>
          <Button asChild variant="gold" size="xl" className="mt-8">
            <Link to="/contact">
              Send an enquiry <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <Reveal delay={120} className="self-end">
          <ContactLines onDark />
        </Reveal>
      </Container>
    </section>
  );
}
