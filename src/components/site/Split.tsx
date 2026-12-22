import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { Container } from "./Section";

export function Split({
  image,
  alt,
  reverse = false,
  children,
  className,
}: {
  image: string;
  alt: string;
  reverse?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("py-20 lg:py-32", className)}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn("lg:col-span-6", reverse && "lg:order-2")}>
          <div className="relative">
            <div
              className={cn(
                "absolute -bottom-5 h-2/3 w-2/3 border border-gold/60",
                reverse ? "-right-5" : "-left-5",
              )}
              aria-hidden="true"
            />
            <img
              src={image}
              alt={alt}
              loading="lazy"
              className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-soft sm:aspect-[4/3] lg:aspect-[4/5]"
            />
          </div>
        </Reveal>
        <Reveal delay={120} className={cn("lg:col-span-6", reverse ? "lg:pr-8" : "lg:pl-8")}>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
