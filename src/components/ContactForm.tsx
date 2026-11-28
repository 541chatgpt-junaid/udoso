"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "@/content/services";
import { Icon } from "./Icon";

type Fields = { name: string; email: string; phone: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", service: "", message: "" };

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Please enter a valid email address, for example name@business.co.uk.";
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(v.phone.trim()))
    e.phone = "Please enter a valid phone number, or leave this field empty.";
  if (!v.service) e.service = "Please choose the service you need.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little about your business and goal (at least 10 characters).";
  return e;
}

type Status = { kind: "idle" | "sending" | "sent" | "error" | "not-connected"; text?: string };

/**
 * Contact form with client-side validation.
 * TODO: set NEXT_PUBLIC_FORM_ENDPOINT (see src/config/site.ts) to a real form endpoint
 * that accepts a JSON POST. Until then the form validates but does NOT pretend to send.
 */
export function ContactForm({ endpoint }: { endpoint: string }) {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // Offer reference from "Claim 20% Off" links (/contact/?offer=christmas-20). Read on the client
  // so the page stays statically rendered; it is sent with the message.
  const [offer, setOffer] = useState("");
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("offer");
    if (ref === "christmas-20") setOffer(ref);
  }, []);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    const next = { ...values, [key]: e.target.value };
    setValues(next);
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validate(next)[key] }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (!endpoint) {
      setStatus({
        kind: "not-connected",
        text: "Sorry, our online form cannot send messages yet. Your message has not been sent. Please try again soon.",
      });
      statusRef.current?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(offer ? { ...values, offer } : values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus({ kind: "sent", text: "Thank you. Your message has been sent. We will reply with the next step." });
    } catch {
      setStatus({ kind: "error", text: "Sorry, your message could not be sent. Please try again." });
    }
    statusRef.current?.focus();
  }

  const field =
    "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-violet/40";
  const border = (k: keyof Fields) => (errors[k] ? "border-magenta ring-1 ring-magenta" : "border-brand/25");
  const describedBy = (k: keyof Fields, hint?: string) =>
    [hint, errors[k] ? `${k}-error` : null].filter(Boolean).join(" ") || undefined;
  const ErrorText = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-brand">
        <Icon name="alert" width={18} height={18} className="mt-px shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-6 sm:p-8" aria-describedby="form-note">
      <p id="form-note" className="text-sm text-ink/65">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {offer && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-brand/20 bg-mist p-4 text-sm font-semibold text-ink">
          <Icon name="gift" width={18} height={18} className="mt-px shrink-0 text-brand" />
          Christmas offer: 20% off udoso service fees will be applied to your quote. Ad spend is not discounted.
        </p>
      )}

      {errorCount > 0 && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-magenta bg-mist p-4 text-sm font-semibold text-ink">
          <Icon name="alert" width={18} height={18} className="mt-px shrink-0 text-brand" />
          Please fix {errorCount} {errorCount === 1 ? "error" : "errors"} below before sending.
        </div>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold text-ink">
            Name <span aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required value={values.name}
            onChange={update("name")} aria-invalid={!!errors.name} aria-describedby={describedBy("name")}
            className={`${field} ${border("name")}`} />
          <ErrorText k="name" />
        </div>
        <div>
          <label htmlFor="email" className="font-semibold text-ink">
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required value={values.email}
            onChange={update("email")} aria-invalid={!!errors.email} aria-describedby={describedBy("email")}
            className={`${field} ${border("email")}`} />
          <ErrorText k="email" />
        </div>
        <div>
          <label htmlFor="phone" className="font-semibold text-ink">
            Phone <span className="font-normal text-ink/65">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone}
            onChange={update("phone")} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")}
            className={`${field} ${border("phone")}`} />
          <ErrorText k="phone" />
        </div>
        <div>
          <label htmlFor="service" className="font-semibold text-ink">
            Service needed <span aria-hidden="true">*</span>
          </label>
          <select id="service" name="service" required value={values.service} onChange={update("service")}
            aria-invalid={!!errors.service} aria-describedby={describedBy("service")}
            className={`${field} ${border("service")}`}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <ErrorText k="service" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-semibold text-ink">
            Message <span aria-hidden="true">*</span>
          </label>
          <p id="message-hint" className="mt-1 text-sm text-ink/65">
            Tell us your business name, your city and what you want to achieve.
          </p>
          <textarea id="message" name="message" rows={6} required value={values.message} onChange={update("message")}
            aria-invalid={!!errors.message} aria-describedby={describedBy("message", "message-hint")}
            className={`${field} ${border("message")}`} />
          <ErrorText k="message" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-7 w-full sm:w-auto" disabled={status.kind === "sending"}>
        <Icon name="arrow" width={22} height={22} />
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="mt-4 outline-none">
        {status.text && (
          <p
            className={`rounded-xl border bg-mist p-4 text-sm font-semibold text-ink ${
              status.kind === "sent" ? "border-brand/25" : "border-magenta"
            }`}
          >
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
