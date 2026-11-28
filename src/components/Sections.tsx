import Link from "next/link";
import type { ReactNode } from "react";
import { formatOfferEndDate, mailHref, siteConfig, telHref, whatsappHref } from "@/config/site";
import { Icon } from "./Icon";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${
        light ? "bg-white/10 text-[#eadcfb] ring-1 ring-white/20" : "bg-[#f3e8ff] text-brand"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionIntro({ title, children, id }: { title: string; children?: ReactNode; id?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-3xl font-extrabold leading-tight sm:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-4 space-y-3 text-lg leading-relaxed">{children}</div>}
    </div>
  );
}

type Crumb = { name: string; path: string };

/** Dark gradient hero for inner pages, with a visible breadcrumb and the page H1. */
export function PageHero({
  title,
  eyebrow,
  crumbs,
  children,
}: {
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-dark-gradient text-[#e9ddf8]">
      <Container className="py-14 sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-white hover:underline underline-offset-4">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <div className="mt-6">
            <Eyebrow light>{eyebrow}</Eyebrow>
          </div>
        )}
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl space-y-3 text-lg leading-relaxed">{children}</div>}
      </Container>
    </section>
  );
}

/** Real contact actions only. Missing details are simply not shown. */
export function ContactLinks({ light = false }: { light?: boolean }) {
  const cls = light ? "text-white hover:underline underline-offset-4" : "link";
  const items = [
    telHref && { href: telHref, label: siteConfig.phone, icon: "call" as const },
    mailHref && { href: mailHref, label: siteConfig.email, icon: "mail" as const },
    whatsappHref && { href: whatsappHref, label: "WhatsApp", icon: "whatsapp" as const },
  ].filter(Boolean) as { href: string; label: string; icon: "call" | "mail" | "whatsapp" }[];
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href} className={`inline-flex items-center gap-2 ${cls}`}>
            <Icon name={i.icon} width={18} height={18} />
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function offerDeadlineSentence(): string {
  const date = formatOfferEndDate();
  return date
    ? `Claim your Christmas 20% discount before ${date}.`
    : "Claim your Christmas 20% discount. Limited time offer.";
}

/** Final call-to-action band used on the homepage and inner pages. */
export function CtaBand({
  title = "Ready to Grow Your UK Business Online?",
  text = "Tell us what you need: a website, an app, better Google rankings, or ads that bring leads. We will reply with a simple plan and a clear price.",
  showOffer = true,
}: {
  title?: string;
  text?: string;
  showOffer?: boolean;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-dark-gradient text-[#e9ddf8]">
      <Container className="py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#a855f7] opacity-25 blur-3xl"
          />
          <h2 id="cta-title" className="relative max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            {title}
          </h2>
          <div className="relative mt-4 max-w-2xl space-y-3 text-lg leading-relaxed">
            <p>{text}</p>
            {showOffer && <p>{offerDeadlineSentence()} Start today and give your business a stronger start online.</p>}
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact/" className="btn btn-primary">
              {showOffer ? "Claim 20% Off" : "Get a Quote"}
            </Link>
            <Link href="/services/" className="btn btn-outline-light">
              View Services
            </Link>
          </div>
          <div className="relative mt-8">
            <ContactLinks light />
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              light ? "bg-white/15 text-white" : "bg-[#f3e8ff] text-brand"
            }`}
          >
            <Icon name="check" width={16} height={16} strokeWidth={2.4} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
