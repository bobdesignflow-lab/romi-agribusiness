import { PHONES, whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(PHONES[0].intl, "Hello ROMI Agribusiness, I would like to enquire about…")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp on ${PHONES[0].display}`}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
