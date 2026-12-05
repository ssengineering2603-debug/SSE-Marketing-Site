"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { indianStates } from "@/data/states";
import { telHref, whatsappHref } from "@/lib/links";
import { QuoteItems, type CatalogueOption, type QuoteLine } from "./QuoteItems";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "error" | "success";
type Errors = Record<string, string>;

const labelClass =
  "block text-[0.9375rem] font-semibold text-navy";
const fieldClass =
  "form-control mt-2 w-full min-h-12";

function Field({
  label,
  htmlFor,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          className="mt-2 text-sm font-medium leading-normal text-error"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm({ catalogue, initialSlug }: { catalogue: CatalogueOption[]; initialSlug?: string }) {
  const initialItems: QuoteLine[] = initialSlug
    ? [{ key: initialSlug, slug: initialSlug, description: "", quantity: "1" }]
    : [];
  const [items, setItems] = useState(initialItems);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Quote-Delivery": "browser" },
        body: JSON.stringify({ ...payload, items: items.map(({ slug, description, quantity }) => ({ slug, description, quantity })) }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: Errors;
        action?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setMessage(
          result.error ??
            "Could not send the request. Please call or WhatsApp us.",
        );
        setStatus("error");

        const firstError = result.errors ? Object.keys(result.errors)[0] : "";
        if (firstError) {
          document.getElementById(`quote-${firstError}`)?.focus();
        }
        return;
      }

      if (result.action && result.fields) {
        // A top-level form lets the customer complete FormSubmit's verification.
        const delivery = document.createElement("form");
        delivery.method = "POST";
        delivery.action = result.action;
        for (const [name, value] of Object.entries(result.fields)) {
          const field = document.createElement("input");
          field.type = "hidden";
          field.name = name;
          field.value = value;
          delivery.appendChild(field);
        }
        document.body.appendChild(delivery);
        delivery.submit();
        delivery.remove();
        setStatus("idle");
        return;
      }
      if (result.ok !== true) throw new Error("Missing quote confirmation");
      setStatus("success");
    } catch {
      setStatus("error");
      setMessage("Network error. Please call or WhatsApp us.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border-t border-navy/20 pt-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          Request sent
        </p>
        <h2 className="heading-subsection mt-3">
          Thank you. We will be in touch.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
          We reply during business hours. For urgent parts, call or WhatsApp us
          directly and mention the machine and part number.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappHref()}>WhatsApp</ButtonLink>
          <ButtonLink href={telHref} variant="outline">
            Call {site.phone}
          </ButtonLink>
        </div>
        <button
          type="button"
          onClick={() => { setItems(initialItems); setStatus("idle"); }}
          className="mt-6 text-sm font-semibold text-slate underline-offset-4 hover:text-navy hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <>
      <noscript>
        <p className="mb-6 border-l-2 border-accent pl-3 text-sm leading-relaxed text-slate">
          The quote form needs JavaScript. Please{" "}
          <a href={telHref} className="underline">
            call {site.phone}
          </a>{" "}
          or{" "}
          <a href={whatsappHref()} className="underline">
            message us on WhatsApp
          </a>
          .
        </p>
      </noscript>

      <form onSubmit={handleSubmit} className="relative">
        <QuoteItems items={items} setItems={setItems} catalogue={catalogue} error={errors.items} />

        <section className="card-surface mt-6 p-5 sm:p-7" aria-labelledby="quote-contact-heading">
          <h2 id="quote-contact-heading" className="display heading-subsection">Contact details</h2>
          <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
            <Field label="Name (required)" htmlFor="quote-name" error={errors.name}>
              <input
                id="quote-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "quote-name-error" : undefined}
                className={fieldClass}
              />
            </Field>

            <Field label="Phone (required)" htmlFor="quote-phone" error={errors.phone}>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                placeholder="Phone or WhatsApp number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                className={fieldClass}
              />
            </Field>

            <Field label="Email (optional)" htmlFor="quote-email" error={errors.email}>
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "quote-email-error" : undefined}
                className={fieldClass}
              />
            </Field>

            <Field label="Company (optional)" htmlFor="quote-company">
              <input
                id="quote-company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Company name"
                className={fieldClass}
              />
            </Field>

            <Field label="State (optional)" htmlFor="quote-state">
              <select
                id="quote-state"
                name="state"
                defaultValue=""
                className={fieldClass}
              >
                <option value="">Select a state</option>
                {indianStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Machine (optional)" htmlFor="quote-machine">
              <input
                id="quote-machine"
                name="machine"
                type="text"
                placeholder="e.g. JCB 3DX"
                className={fieldClass}
              />
            </Field>

            <Field
              label="Message (optional)"
              htmlFor="quote-message"
              className="sm:col-span-2"
            >
              <textarea
                id="quote-message"
                name="message"
                rows={3}
                placeholder="Machine year, delivery requirements, or other details."
                className="form-control mt-2 w-full min-h-12 resize-y py-3"
              />
            </Field>
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            We use your details only to respond to this enquiry.
          </p>
          <Button
            type="submit"
            disabled={status === "submitting"}
            className="shrink-0"
          >
            {status === "submitting" ? "Sending…" : "Send request"}
          </Button>
        </div>

        {status === "error" && message ? (
          <p
            role="alert"
            className="mt-5 border-l-2 border-error pl-3 text-sm leading-relaxed text-error"
          >
            {message}
          </p>
        ) : null}

        <div className="absolute -left-[9999px] top-0" aria-hidden="true">
          <label htmlFor="quote-website">Website</label>
          <input
            id="quote-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </form>
    </>
  );
}
