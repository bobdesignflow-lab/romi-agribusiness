import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AVAILABILITY_LABEL, type Availability, type Product } from "@/lib/catalogue";
import type { EnquiryField } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

import { EnquiryForm } from "./EnquiryForm";

const PRODUCT_FIELDS: readonly EnquiryField[] = [
  { name: "name", label: "Your name", kind: "text", required: true },
  { name: "phone", label: "Phone number", kind: "tel", required: true },
  { name: "quantity", label: "Quantity needed", kind: "text", placeholder: "e.g. 10 trays", wide: true },
  { name: "message", label: "Anything else we should know", kind: "textarea" },
];

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        availability === "available"
          ? "bg-primary text-primary-foreground"
          : "bg-gold text-gold-foreground",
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
        <h3 className="text-2xl">{product.name}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          <MapPin className="size-3.5 text-gold" />
          {product.origin}
        </p>
        <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{product.description}</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-6 w-full" size="lg" aria-label={`Enquire about ${product.name}`}>
              Enquire
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
            <DialogHeader>
              <DialogTitle className="font-display text-3xl font-normal">{product.name}</DialogTitle>
              <DialogDescription>
                {product.availability === "available"
                  ? "Tell us how much you need and we will confirm your order."
                  : "This product is seasonal. Tell us what you need and we will confirm when it is in supply."}
              </DialogDescription>
            </DialogHeader>
            <EnquiryForm title={`Product enquiry: ${product.name}`} fields={PRODUCT_FIELDS} />
          </DialogContent>
        </Dialog>
      </div>
    </article>
  );
}
