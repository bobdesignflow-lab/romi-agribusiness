import { Phone } from "lucide-react";

import { PHONES, telHref, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function ContactLines({ onDark = false }: { onDark?: boolean }) {
  return (
    <ul className="grid gap-4">
      {PHONES.map((p) => (
        <li
          key={p.intl}
          className={cn(
            "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b pb-4",
            onDark ? "border-primary-foreground/15" : "border-border",
          )}
        >
          <span className="font-display text-2xl sm:text-3xl">{p.display}</span>
          <span className="flex gap-2 text-sm font-medium">
            <a
              href={telHref(p.intl)}
              aria-label={`Call ${p.display}`}
              className={cn(
                "inline-flex items-center gap-2 rounded-md border px-3 py-2 transition-colors",
                onDark
                  ? "border-primary-foreground/30 hover:bg-primary-foreground hover:text-primary"
                  : "border-input hover:bg-primary hover:text-primary-foreground",
              )}
            >
              <Phone className="size-4" />
              Call
            </a>
            <a
              href={whatsappUrl(p.intl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${p.display}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold px-3 py-2 text-gold-foreground transition-colors hover:bg-gold/90"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
          </span>
        </li>
      ))}
    </ul>
  );
}
