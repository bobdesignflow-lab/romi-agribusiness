import { AlertCircle, CheckCircle2, ExternalLink, RotateCcw } from "lucide-react";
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

type ConfirmationState = {
  phoneDisplay: string;
  whatsappHref: string;
  message: string;
};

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
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  const errorCount = Object.keys(errors).length;

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const resetForm = () => {
    setValues(defaults);
    setErrors({});
    setConfirmation(null);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateEnquiry(fields, values);
    if (!result.ok) {
      setErrors(result.errors);
      setConfirmation(null);
      const firstInvalid = fields.find((f) => result.errors[f.name]);
      if (firstInvalid) {
        const el = document.getElementById(`${uid}-${firstInvalid.name}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    const phone = PHONES.find((p) => p.intl === line) ?? PHONES[0];
    const message = formatEnquiryMessage(title, fields, result.data);
    const whatsappHref = whatsappUrl(phone.intl, message);

    window.open(whatsappHref, "_blank", "noopener,noreferrer");
    setConfirmation({
      phoneDisplay: phone.display,
      whatsappHref,
      message,
    });
  };

  if (confirmation) {
    return (
      <div
        role="status"
        className="grid gap-5 rounded-md border border-primary/20 bg-card p-6 text-card-foreground shadow-sm"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl">Enquiry ready to send</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Your details have been formatted and opened in WhatsApp for{" "}
              <strong className="font-semibold text-foreground">{confirmation.phoneDisplay}</strong>
              . Please press <strong>Send</strong> in WhatsApp to deliver your enquiry to ROMI
              Agribusiness.
            </p>
          </div>
        </div>

        <pre className="max-h-60 overflow-auto whitespace-pre-wrap rounded-md border border-border bg-secondary/70 p-4 font-sans text-sm leading-relaxed text-foreground">
          {confirmation.message}
        </pre>

        <div className="flex flex-wrap gap-3">
          <Button asChild variant="gold" size="lg">
            <a href={confirmation.whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              Open WhatsApp ({confirmation.phoneDisplay})
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={() => setConfirmation(null)}>
            Edit details
          </Button>
          <Button type="button" variant="ghost" size="lg" onClick={resetForm}>
            <RotateCcw className="size-4" />
            New enquiry
          </Button>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Note: Direct email submission is not configured on this website yet, so enquiries are
          delivered via WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <p className="text-xs text-muted-foreground sm:col-span-2">
        Fields marked <span className="font-semibold text-primary">*</span> are required.
      </p>

      {errorCount > 0 ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:col-span-2"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            Please check the{" "}
            {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`} below
            before sending your enquiry.
          </p>
        </div>
      ) : null}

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
            className={cn(
              "grid gap-2",
              (field.wide || field.kind === "textarea") && "sm:col-span-2",
            )}
          >
            <Label htmlFor={id}>
              {field.label}
              {field.required ? (
                <>
                  <span className="ml-0.5 text-primary" aria-hidden="true">
                    *
                  </span>
                  <span className="sr-only"> (required)</span>
                </>
              ) : (
                <span className="font-normal text-muted-foreground"> (optional)</span>
              )}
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
                autoComplete={
                  field.kind === "tel" ? "tel" : field.kind === "email" ? "email" : "on"
                }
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
        <legend className="text-sm font-medium">Send via WhatsApp to</legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" variant="gold" size="xl" className="w-full sm:w-auto">
            <WhatsAppIcon />
            {submitLabel}
          </Button>
          <a
            href={whatsappUrl(PHONES[0].intl)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Or chat on WhatsApp ({PHONES[0].display})
          </a>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Your enquiry opens as a prefilled WhatsApp message containing the details above. Direct
          email delivery is not configured yet, so please press send in WhatsApp to deliver your
          enquiry.
        </p>
      </div>
    </form>
  );
}
