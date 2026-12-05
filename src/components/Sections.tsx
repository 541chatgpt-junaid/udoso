import Link from "next/link";
import type { ReactNode } from "react";
import { formatOfferEndDate, offerHref, phoneDisplay, telHref, whatsappHref } from "@/config/site";
import { Icon, type IconKey } from "./Icon";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/**
 * Badge (eyebrow). tone="dark" (default): solid #6900AD with white text, for dark sections.
 * tone="light": #6900AD text on the light purple-grey, for white sections.
 */
export function Eyebrow({
  children,
  icon = true,
  tone = "dark",
}: {
  children: ReactNode;
  icon?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <p className={tone === "light" ? "badge badge-light" : "badge"}>
      {icon && <Icon name="sparkle" width={18} height={18} className="shrink-0" />}
      {children}
    </p>
  );
}

export function SectionIntro({
  title,
  children,
  id,
  center = false,
}: {
  title: string;
  children?: ReactNode;
  id?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
        {title}
      </h2>
      {children && <div className="mt-4 space-y-3 text-lg leading-relaxed">{children}</div>}
    </div>
  );
}

/** Soft purple glow, light particles and sparks used on every dark gradient section. */
export function HeroGlow({ sparks = true }: { sparks?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow -right-24 -top-32 h-[30rem] w-[30rem] opacity-60" />
      <div className="hero-glow right-[18%] bottom-[-14rem] h-[24rem] w-[24rem] opacity-40" />
      <div className="hero-particles" />
      {sparks && (
        <>
          <span className="hero-spark right-[22%] top-[28%] hidden lg:block" />
          <span className="hero-spark right-[17%] bottom-[16%] hidden h-3.5 w-3.5 opacity-80 lg:block" />
          <span className="hero-spark right-[9%] top-[62%] hidden h-1.5 w-1.5 lg:block" />
        </>
      )}
    </div>
  );
}

/** Gradient line icon at display size, as on the service cards. */
export function FeatureIcon({ name, size = 52 }: { name: IconKey; size?: number }) {
  return <Icon name={name} gradient width={size} height={size} strokeWidth={1.6} />;
}

type Crumb = { name: string; path: string };

/** Dark gradient hero for inner pages, with a visible breadcrumb and the page H1. */
export function PageHero({
  title,
  eyebrow,
  crumbs,
  children,
  aside,
}: {
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Optional compact panel shown on the right of the hero (below the text on mobile). */
  aside?: ReactNode;
}) {
  return (
    <section className="bg-dark-gradient relative overflow-hidden text-white/80">
      <HeroGlow />
      <Container className="relative py-14 sm:py-20">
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
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14" : undefined}>
          <div>
            {eyebrow && (
              <div className="mt-7">
                <Eyebrow>{eyebrow}</Eyebrow>
              </div>
            )}
            <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-[3.5rem]">{title}</h1>
            {children && <div className="mt-5 max-w-2xl space-y-3 text-lg leading-relaxed">{children}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

/** Real contact actions only. Missing details are simply not shown. */
/**
 * Small line under final CTA buttons: "Or call / WhatsApp +44 7918 756420."
 * "call" links to tel:, "WhatsApp" to wa.me; all values come from the site config.
 */
export function CallWhatsAppLine({ light = true, className = "" }: { light?: boolean; className?: string }) {
  if (!telHref || !whatsappHref) return null;
  const linkCls = light
    ? "font-semibold text-white underline underline-offset-4 hover:decoration-2"
    : "link";
  return (
    <p className={`text-[15px] ${light ? "text-white/85" : ""} ${className}`}>
      Or{" "}
      <a href={telHref} className={linkCls}>
        call
      </a>{" "}
      /{" "}
      <a href={whatsappHref} className={linkCls} rel="noopener">
        WhatsApp
      </a>{" "}
      <span className="whitespace-nowrap">{`${phoneDisplay}.`}</span>
    </p>
  );
}

export function offerDeadlineSentence(): string {
  const date = formatOfferEndDate();
  return date
    ? `Claim your Christmas 20% discount before ${date}.`
    : "Claim your Christmas 20% discount. Limited-time offer.";
}

/** Final call-to-action band: message on the left, compact Christmas offer panel on the right. */
export function CtaBand({
  title = "Ready to Grow Your UK Business Online?",
  text = "Tell us what you need: a website, an app, better Google rankings, or ads that bring leads. We will reply with a simple plan and a written quote.",
  showOffer = true,
  panelButton = true,
}: {
  title?: string;
  text?: string;
  showOffer?: boolean;
  /** Show the "Claim 20% Off" button inside the offer panel. Off where it would repeat the main button. */
  panelButton?: boolean;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-white">
      <Container className="py-16 sm:py-20">
        <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/80 shadow-lift sm:p-10 lg:p-12">
          <HeroGlow sparks={false} />
          <div className={`relative grid items-center gap-8 ${showOffer ? "lg:grid-cols-[1.4fr_1fr] lg:gap-12" : ""}`}>
            <div>
              <h2 id="cta-title" className="max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {title}
              </h2>
              <div className="mt-4 max-w-2xl space-y-3 text-lg leading-relaxed">
                <p>{text}</p>
                {/* One string, so the two sentences never render as "offer.Start" when text nodes are joined. */}
                {showOffer && <p>{`${offerDeadlineSentence()} Start today and give your business a stronger start online.`}</p>}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={showOffer ? offerHref : "/contact/"} className="btn btn-primary">
                  <Icon name={showOffer ? "gift" : "arrow"} width={22} height={22} />
                  {showOffer ? "Claim 20% Off" : "Get a Quote"}
                </Link>
                <Link href="/services/" className="btn btn-outline-light">
                  <Icon name="arrow" width={22} height={22} />
                  View Services
                </Link>
              </div>
              <CallWhatsAppLine className="mt-5" />
            </div>
            {showOffer && (
              <aside aria-labelledby="cta-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-7">
                <p className="badge">
                  <Icon name="gift" width={18} height={18} className="shrink-0" />
                  Christmas offer
                </p>
                <h3 id="cta-offer-title" className="mt-4 text-2xl font-extrabold text-white">
                  20% Off Service Fees
                </h3>
                <div className="mt-4 text-[15px]">
                  <CheckList
                    light
                    items={["udoso Digital Marketing service fees only", "Ad spend is not discounted", "Final price confirmed in writing"]}
                  />
                </div>
                {panelButton && (
                  <Link href={offerHref} className="btn btn-primary btn-sm mt-6 w-full">
                    Claim 20% Off
                  </Link>
                )}
              </aside>
            )}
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
          <Icon
            name="check"
            width={22}
            height={22}
            strokeWidth={2.4}
            gradient={!light}
            className={`mt-0.5 shrink-0 ${light ? "text-white" : ""}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
