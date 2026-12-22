import { MapPin, Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AVAILABILITY_LABEL,
  productWhatsappUrl,
  type Availability,
  type Product,
} from "@/lib/catalogue";
import { PRODUCT_ENQUIRY_FIELDS } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

import { EnquiryForm } from "./EnquiryForm";
import { WhatsAppIcon } from "./WhatsAppIcon";

const UNIT_TO_OPTION: Record<string, string> = {
  Crate: "crates",
  Bag: "bags",
  Tray: "trays",
};

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        availability === "available"
          ? "bg-primary text-primary-foreground"
          : availability === "limited"
            ? "bg-gold text-gold-foreground"
            : "border border-primary-foreground/20 bg-forest-deep/90 text-primary-foreground",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {AVAILABILITY_LABEL[availability]}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <AvailabilityBadge availability={product.availability} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-primary">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-2xl">{product.name}</h3>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
            {product.origin}
          </span>
          {product.unit ? (
            <span className="flex items-center gap-1.5">
              <Package className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
              Unit: {product.unit}
            </span>
          ) : null}
        </div>
        <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{product.description}</p>
        <div className="mt-6 grid gap-2">
          <Button asChild variant="gold" className="w-full" size="lg">
            <a
              href={productWhatsappUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire on WhatsApp about ${product.name}`}
            >
              <WhatsAppIcon className="size-4" />
              Enquire on WhatsApp
            </a>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full"
                size="sm"
                aria-label={`Send a detailed enquiry about ${product.name}`}
              >
                Send enquiry form
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
              <DialogHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {product.category}
                </p>
                <DialogTitle className="font-display text-3xl font-normal">
                  {product.name}
                </DialogTitle>
                <DialogDescription>
                  Tell us the quantity you need and we will confirm current availability, pricing
                  and supply options.
                </DialogDescription>
              </DialogHeader>
              <EnquiryForm
                title="Produce & Product Enquiry"
                fields={PRODUCT_ENQUIRY_FIELDS}
                defaults={{
                  products: product.name,
                  ...(product.unit && UNIT_TO_OPTION[product.unit]
                    ? { unit: UNIT_TO_OPTION[product.unit] }
                    : {}),
                }}
                submitLabel="Send product enquiry"
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </article>
  );
}
