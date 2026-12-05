"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/track";
import { Icon } from "./Icon";

/** Services visitors can tick (udoso services only, plus "Not sure yet"). */
const SERVICE_OPTIONS = ["Web Development", "Mobile App Development", "SEO", "Google Ads", "Meta Ads", "Not sure yet"];

/**
 * Budget ranges are the visitor's own budget, not udoso prices.
 * TODO: confirm these ranges with udoso before launch.
 */
const BUDGET_OPTIONS = ["Under £500", "£500 – £1,000", "£1,000 – £3,000", "£3,000 – £5,000", "£5,000+", "Not sure yet"];

type Fields = { name: string; email: string; phone: string; company: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields | "services", string>>;

const empty: Fields = { name: "", email: "", phone: "", company: "", budget: "", message: "" };

function validate(v: Fields, services: string[]): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Please enter a valid email address, for example name@business.co.uk.";
  if (v.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(v.phone.trim()))
    e.phone = "Please enter a valid phone number, or leave this field empty.";
  if (services.length === 0) e.services = "Please choose at least one service.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little about your project (at least 10 characters).";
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
  const [services, setServices] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // Offer reference from "Claim 20% Off" links (/contact/?offer=christmas-20), sent with the message.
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
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: validate(next, services)[key] }));
  };

  const toggleService = (s: string) => {
    const next = services.includes(s) ? services.filter((x) => x !== s) : [...services, s];
    setServices(next);
    if (errors.services) setErrors((prev) => ({ ...prev, services: validate(values, next).services }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values, services);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const sel = firstInvalid === "services" ? 'input[name="services"]' : `[name="${firstInvalid}"]`;
      formRef.current?.querySelector<HTMLElement>(sel)?.focus();
      return;
    }
    const formParams = { form_name: "contact", services_count: services.length, offer: offer ? "christmas-20" : undefined };
    track("form_submit_attempt", formParams);
    if (!endpoint) {
      track("form_not_sent", { ...formParams, reason: "not_connected" });
      setStatus({
        kind: "not-connected",
        text: "Sorry, our online form cannot send messages yet. Your message has not been sent. Please call or message us on WhatsApp instead.",
      });
      statusRef.current?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const payload = { ...values, services, ...(offer ? { offer } : {}) };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { ...formParams, lead_source: "contact_form" });
      setValues(empty);
      setServices([]);
      setStatus({ kind: "sent", text: "Thank you. Your message has been sent. We will reply with the next step." });
    } catch {
      track("form_not_sent", { ...formParams, reason: "error" });
      setStatus({ kind: "error", text: "Sorry, your message could not be sent. Please try again." });
    }
    statusRef.current?.focus();
  }

  const field =
    "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-violet/40";
  const border = (k: keyof Errors) => (errors[k] ? "border-magenta ring-1 ring-magenta" : "border-brand/25");
  const describedBy = (k: keyof Errors, hint?: string) =>
    [hint, errors[k] ? `${k}-error` : null].filter(Boolean).join(" ") || undefined;
  const ErrorText = ({ k }: { k: keyof Errors }) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-brand">
        <Icon name="alert" width={18} height={18} className="mt-px shrink-0" />
        {errors[k]}
      </p>
    ) : null;
  const label = "font-heading text-[15px] font-bold text-ink";
  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="form-title" className="card p-6 sm:p-8">
      <h2 id="form-title" className="text-2xl font-extrabold sm:text-[1.75rem]">
        Get in Touch
      </h2>
      <p id="form-note" className="mt-2 text-[15px]">
        Tell us about your project and we will reply with the next step. Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {offer && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-brand/20 bg-mist p-4 text-sm font-semibold text-ink">
          <Icon name="gift" width={18} height={18} className="mt-px shrink-0 text-brand" />
          Christmas offer: 20% off udoso Digital Marketing service fees will be applied to your quote. Ad spend is not discounted.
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
          <label htmlFor="name" className={label}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required value={values.name}
            onChange={update("name")} aria-invalid={!!errors.name} aria-describedby={describedBy("name")}
            className={`${field} ${border("name")}`} />
          <ErrorText k="name" />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required value={values.email}
            onChange={update("email")} aria-invalid={!!errors.email} aria-describedby={describedBy("email")}
            className={`${field} ${border("email")}`} />
          <ErrorText k="email" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone <span className="font-normal text-ink/65">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone}
            onChange={update("phone")} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")}
            className={`${field} ${border("phone")}`} />
          <ErrorText k="phone" />
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Company <span className="font-normal text-ink/65">(optional)</span>
          </label>
          <input id="company" name="company" type="text" autoComplete="organization" value={values.company}
            onChange={update("company")} className={`${field} ${border("company")}`} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="budget" className={label}>
            Budget Range <span className="font-normal text-ink/65">(optional)</span>
          </label>
          <select id="budget" name="budget" value={values.budget} onChange={update("budget")}
            className={`${field} ${border("budget")}`}>
            <option value="">Choose a budget range</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <fieldset className="sm:col-span-2" aria-describedby={describedBy("services")}>
          <legend className={label}>
            Services Interested In <span aria-hidden="true">*</span>
          </legend>
          <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {SERVICE_OPTIONS.map((s, i) => (
              <label key={s} htmlFor={`service-${i}`} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-1 text-[15px] text-ink hover:bg-mist">
                <input
                  id={`service-${i}`}
                  type="checkbox"
                  name="services"
                  value={s}
                  checked={services.includes(s)}
                  onChange={() => toggleService(s)}
                  aria-invalid={!!errors.services}
                  className="h-5 w-5 shrink-0 accent-[#6900ad]"
                />
                {s}
              </label>
            ))}
          </div>
          <ErrorText k="services" />
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message <span aria-hidden="true">*</span>
          </label>
          <p id="message-hint" className="mt-1 text-sm text-ink/65">
            Tell us your business name, your city and what you want to achieve.
          </p>
          <textarea id="message" name="message" rows={5} required value={values.message} onChange={update("message")}
            aria-invalid={!!errors.message} aria-describedby={describedBy("message", "message-hint")}
            className={`${field} ${border("message")}`} />
          <ErrorText k="message" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-7 w-full" disabled={status.kind === "sending"}>
        <Icon name="arrow" width={22} height={22} />
        {status.kind === "sending" ? "Sending…" : "Send Message"}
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
