import { CheckCircle2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatEnquiryMessage, validateEnquiry, type EnquiryField } from "@/lib/enquiry";
import { PHONES, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function EnquiryForm({
  title,
  fields,
  defaults = {},
  submitLabel = "Send via WhatsApp",
}: {
  title: string;
  fields: readonly EnquiryField[];
  defaults?: Record<string, string>;
  submitLabel?: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [line, setLine] = useState<string>(PHONES[0].intl);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const set = (name: string, value: string) => setValues((v) => ({ ...v, [name]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateEnquiry(fields, values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    const phone = PHONES.find((p) => p.intl === line) ?? PHONES[0];
    const url = whatsappUrl(phone.intl, formatEnquiryMessage(title, fields, result.data));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentTo(phone.display);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `${uid}-${field.name}`;
        const error = errors[field.name];
        const value = values[field.name] ?? "";
        const common = {
          id,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
        };
        return (
          <div
            key={field.name}
            className={cn("grid gap-2", (field.wide || field.kind === "textarea") && "sm:col-span-2")}
          >
            <Label htmlFor={id}>
              {field.label}
              {field.required ? null : <span className="font-normal text-muted-foreground"> (optional)</span>}
            </Label>
            {field.kind === "textarea" ? (
              <Textarea
                {...common}
                rows={4}
                maxLength={1000}
                value={value}
                placeholder={field.placeholder ?? ""}
                onChange={(e) => set(field.name, e.target.value)}
                className="bg-card"
              />
            ) : field.kind === "select" ? (
              <Select value={value} onValueChange={(v) => set(field.name, v)}>
                <SelectTrigger {...common} className="h-11 bg-card">
                  <SelectValue placeholder={field.placeholder ?? "Choose…"} />
                </SelectTrigger>
                <SelectContent>
                  {(field.options ?? []).map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Input
                {...common}
                type={field.kind}
                maxLength={120}
                value={value}
                placeholder={field.placeholder ?? ""}
                autoComplete={field.kind === "tel" ? "tel" : field.kind === "email" ? "email" : "on"}
                onChange={(e) => set(field.name, e.target.value)}
                className="h-11 bg-card"
              />
            )}
            {error ? (
              <p id={`${id}-error`} className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <fieldset className="grid gap-2 sm:col-span-2">
        <legend className="text-sm font-medium">Send to</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {PHONES.map((p) => (
            <label
              key={p.intl}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-md border px-3 py-2.5 text-sm font-medium transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring",
                line === p.intl
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card hover:bg-accent",
              )}
            >
              <input
                type="radio"
                name={`${uid}-line`}
                value={p.intl}
                checked={line === p.intl}
                onChange={() => setLine(p.intl)}
                className="sr-only"
              />
              {p.display}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <Button type="submit" variant="gold" size="xl" className="w-full sm:w-auto">
          <WhatsAppIcon />
          {submitLabel}
        </Button>
        <p className="mt-3 text-sm text-muted-foreground">
          Your details open as a ready-to-send WhatsApp message. Press send in WhatsApp to deliver it.
        </p>
        {sentTo ? (
          <p role="status" className="mt-4 flex items-start gap-2 rounded-md bg-secondary p-4 text-sm">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
            WhatsApp has opened with your enquiry addressed to {sentTo}. Press send there to deliver it.
          </p>
        ) : null}
      </div>
    </form>
  );
}
