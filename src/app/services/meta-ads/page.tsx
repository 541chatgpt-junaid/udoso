import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  mtAccount,
  mtCosts,
  mtPackages,
  mtDirect,
  mtFaqs,
  mtFinal,
  mtHero,
  mtHow,
  mtIncludes,
  mtDestination,
  mtMeta,
  mtNeed,
  mtRelated,
  mtReporting,
  mtWho,
} from "@/content/metaAdsPage";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  graph,
  orgId,
  organizationSchema,
  pageMetadata,
  websiteId,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: mtMeta.title,
  description: mtMeta.description,
  path: mtMeta.path,
  ogTitle: mtMeta.ogTitle,
  ogDescription: mtMeta.ogDescription,
});

/*
 * Visuals: the planned assets (meta-ads-services-uk.webp, facebook-instagram-ad-example-uk.webp,
 * meta-ads-reporting-example.webp) do not exist, and the old lifestyle phone photo is no longer used.
 * Coded panels with labels only: no figures, likes, results or team claims.
 */

/**
 * Example advert plus the places it can send people (matches the "Where Your Ads Send People" copy).
 * Clearly marked as an example: made-up business, no likes, reach, clicks or results.
 */
const adDestinations: { icon: IconKey; label: string }[] = [
  { icon: "layers", label: "Website page" },
  { icon: "target", label: "Landing page" },
  { icon: "clipboard", label: "Lead form" },
  { icon: "call", label: "Phone call" },
  { icon: "whatsapp", label: "WhatsApp" },
  { icon: "chat", label: "Messenger / Instagram" },
];

function ExampleAdvert({ alt }: { alt: string }) {
  return (
    <div role="img" aria-label={alt} className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8">
      <HeroGlow sparks={false} />
      <div aria-hidden="true" className="relative mx-auto max-w-md">
        <div className="flex items-center justify-between">
          <span className="font-heading text-sm font-bold uppercase tracking-wider text-white/85">Example advert</span>
          <span className="rounded-full bg-brand px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white">
            Example
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl bg-white text-ink shadow-lift">
          <div className="flex items-center gap-3 px-4 pt-4">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient font-heading text-sm font-bold text-white">
              YB
            </span>
            <span className="flex-1 leading-tight">
              <span className="block font-heading text-sm font-bold">Your Business</span>
              <span className="block text-[11px] font-semibold text-ink/65">Sponsored</span>
            </span>
          </div>
          <p className="px-4 pt-3 text-[13px] leading-snug">
            Need a local plumber this week? Message us for a free quote, with no call-out charge for quotes.
          </p>
          <div className="bg-brand-gradient mt-3 flex aspect-[2/1] items-center justify-center">
            <Icon name="pin" width={40} height={40} className="text-white/90" />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="leading-tight">
              <span className="block text-[11px] font-semibold uppercase text-ink/60">WhatsApp</span>
              <span className="block font-heading text-[13px] font-bold">Free quote in your area</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 font-heading text-[11px] font-bold text-white">
              <Icon name="whatsapp" width={14} height={14} />
              Send message
            </span>
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
          <Icon name="arrow" width={18} height={18} className="rotate-90" />
          Where the advert can send people
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {adDestinations.map((d) => (
            <li
              key={d.label}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[13px] font-semibold text-white"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand">
                <Icon name={d.icon} width={15} height={15} />
              </span>
              {d.label}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-[12px] text-white/70">One destination is agreed in your written plan before launch.</p>
      </div>
    </div>
  );
}

function ChecklistVisual({ alt, title, icon, rows, tag }: { alt: string; title: string; icon: IconKey; rows: string[]; tag?: string }) {
  return (
    <div role="img" aria-label={alt} className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8">
      <HeroGlow sparks={false} />
      <div aria-hidden="true" className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
              <Icon name={icon} width={24} height={24} />
            </span>
            <span className="font-heading text-lg font-bold text-white">{title}</span>
          </span>
          {tag && (
            <span className="rounded-full bg-brand px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white">
              {tag}
            </span>
          )}
        </div>
        <ul className="mt-5 space-y-3">
          {rows.map((row) => (
            <li key={row} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="flex items-center gap-3 text-[15px] font-semibold text-white">
                <Icon name="check" width={18} height={18} strokeWidth={2.6} className="shrink-0 text-violet" />
                {row}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TextCard({ id, icon, heading, paragraphs, children }: { id: string; icon: IconKey; heading: string; paragraphs: string[]; children?: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="card p-6 sm:p-8">
      <FeatureIcon name={icon} size={40} />
      <h2 id={id} className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
        {heading}
      </h2>
      <div className="mt-4 space-y-3 leading-relaxed">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {children}
    </section>
  );
}

function ArrowLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={`link ${className}`}>
      {label}
      <span aria-hidden="true">&nbsp;→</span>
    </Link>
  );
}

export default function MetaAdsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "Meta Ads", path: mtMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${mtMeta.path}#webpage`),
      name: mtMeta.title,
      description: mtMeta.description,
      url: absoluteUrl(mtMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${mtMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": absoluteUrl(`${mtMeta.path}#service`),
      name: "Meta Ads Services UK",
      serviceType: "Meta Ads management",
      description: mtMeta.description,
      url: absoluteUrl(mtMeta.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: mtPackages.heading,
        itemListElement: mtPackages.plans.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} Facebook ads management`,
          description: `${plan.spendNote}. ${plan.features.join(", ")}.`,
          price: plan.price,
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.price,
            priceCurrency: "GBP",
            unitText: "MONTH",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
          url: absoluteUrl(`${mtMeta.path}#${plan.id}`),
        })),
      },
    },
    breadcrumbSchema(crumbs),
    faqSchema(mtFaqs),
  );

  // FAQs in two columns on desktop (all of them stay in one FAQPage schema).
  const half = Math.ceil(mtFaqs.length / 2);

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, entity + no-guarantee sentences, CTAs (left) and cost panel (right) */}
      <section aria-labelledby="mt-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-8 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white">
                {crumbs.map((c, i) => (
                  <li key={c.path} className="flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {i === crumbs.length - 1 ? (
                      <span aria-current="page" className="font-semibold">
                        {c.name}
                      </span>
                    ) : (
                      <Link href={c.path} className="underline-offset-4 hover:underline">
                        {c.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-4 sm:mt-6">
              <Eyebrow>{mtHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="mt-hero-title"
              className="mt-4 text-[2.3rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {mtHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {mtHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={mtHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {mtHero.primary.label}
              </Link>
              <Link href={mtHero.secondary.href} className="btn btn-outline-light">
                {mtHero.secondary.label}
              </Link>
            </div>
          </div>

          <aside aria-label={mtHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="clipboard" width={18} height={18} />
              Cost summary
            </p>
            <ul className="mt-4 space-y-3">
              {mtHero.panel.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Icon name="check" width={16} height={16} strokeWidth={2.6} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {/* 2 + 3. Direct answer and who this is for (side by side on desktop) */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="mt-what-title" icon="target" heading={mtDirect.heading} paragraphs={mtDirect.paragraphs} />
          <TextCard id="mt-who-title" icon="pin" heading={mtWho.heading} paragraphs={mtWho.paragraphs}>
            <p className="mt-5">
              <ArrowLink href={mtWho.link.href} label={mtWho.link.label} />
            </p>
          </TextCard>
        </Container>
      </div>

      {/* 4. What is included (each item with its short description; five equal cards) */}
      <section aria-labelledby="mt-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="mt-includes-title" title={mtIncludes.heading} center>
            <p>{mtIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {mtIncludes.items.map((it, i) => (
              <article key={it.title} className={`card p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Where your ads send people (+ Web Development link and example advert visual) */}
      <section aria-labelledby="mt-destination-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="mt-destination-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {mtDestination.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {mtDestination.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <ArrowLink href={mtDestination.link.href} label={mtDestination.link.label} className="text-lg" />
            </p>
          </div>
          <ExampleAdvert alt={mtDestination.visualAlt} />
        </Container>
      </section>

      {/* 5b. Packages (prices from mtPackages; ad spend always separate) */}
      <section aria-labelledby="mt-packages-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="mt-packages-title" title={mtPackages.heading} center>
            <p>{mtPackages.intro}</p>
          </SectionIntro>
          <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-3">
            {mtPackages.plans.map((plan) => (
              <article
                key={plan.id}
                id={plan.id}
                aria-labelledby={`mt-plan-${plan.id}`}
                className={`card relative flex scroll-mt-28 flex-col p-6 sm:p-8 ${plan.popular ? "ring-2 ring-brand" : ""}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider text-white">
                    Most popular
                  </span>
                )}
                <h3 id={`mt-plan-${plan.id}`} className="text-2xl font-extrabold">
                  {plan.name}
                </h3>
                <p className="mt-1 text-[15px]">{plan.bestFor}</p>
                <p className="mt-5 font-heading text-ink">
                  <span className="text-4xl font-extrabold">£{plan.price}</span>
                  <span className="text-base font-semibold"> / month</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-brand">{plan.spendNote}</p>
                <div className="mt-5 border-t border-brand/10 pt-5">
                  <CheckList items={plan.features} />
                </div>
                <p className="mt-auto pt-6">
                  <Link href={mtPackages.cta.href} className={`btn w-full ${plan.popular ? "btn-primary" : "btn-outline"}`}>
                    {mtPackages.cta.label}
                  </Link>
                </p>
              </article>
            ))}
          </div>
          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-2 text-[15px]">
            {mtPackages.notes.map((n) => (
              <li key={n} className="flex items-center gap-2">
                <Icon name="check" width={16} height={16} strokeWidth={2.6} className="shrink-0 text-brand" />
                {n}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 6. Costs and ad spend */}
      <section aria-labelledby="mt-costs-title" className="bg-mist">
        <Container className="grid items-start gap-8 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <h2 id="mt-costs-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {mtCosts.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {mtCosts.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 text-lg">
              <Link href={mtCosts.costGuide.href} className="link">
                {mtCosts.costGuide.label}
                <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="font-heading text-lg font-bold text-ink">{mtCosts.listTitle}</p>
            <div className="mt-4">
              <CheckList items={mtCosts.factors} />
            </div>
          </div>
        </Container>
      </section>

      {/* 7 + 8. What we need from you, and account access and ownership */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="mt-need-title" icon="clipboard" heading={mtNeed.heading} paragraphs={mtNeed.paragraphs} />
          <TextCard id="mt-account-title" icon="layers" heading={mtAccount.heading} paragraphs={mtAccount.paragraphs} />
        </Container>
      </div>

      {/* 9. How it works (step number shown once, in the heading) */}
      <section aria-labelledby="mt-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="mt-how-title" title={mtHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {mtHow.steps.map((step) => (
              <div key={step.title} className="card p-6">
                <h3 className="text-lg font-bold">
                  <span className="text-brand">{step.number}</span> {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. Reporting and honesty (+ View Work and Demos link) */}
      <section aria-labelledby="mt-reporting-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="mt-reporting-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {mtReporting.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {mtReporting.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <ArrowLink href={mtReporting.link.href} label={mtReporting.link.label} className="text-lg" />
            </p>
          </div>
          <ChecklistVisual alt={mtReporting.visualAlt} title="Meta Ads report" icon="chart" rows={mtReporting.visualRows} tag="Example" />
        </Container>
      </section>

      {/* 11. FAQs: contact guidance under the heading, two columns on desktop; schema matches */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Meta Ads FAQs" center>
            <p>
              Can’t find your answer?{" "}
              <span className="whitespace-nowrap">
                <Link href="/contact/" className="link">
                  Send us a message
                </Link>
                .
              </span>
            </p>
          </SectionIntro>
          <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
            <FaqAccordion faqs={mtFaqs.slice(0, half)} />
            <FaqAccordion faqs={mtFaqs.slice(half)} defaultOpen={null} />
          </div>
        </Container>
      </section>

      {/* 12. Related services */}
      <section aria-labelledby="mt-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="mt-related-title" title={mtRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mtRelated.items.map((r) => (
              <article key={r.title} className="card flex flex-col p-6">
                <FeatureIcon name={r.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{r.text}</p>
                <p className="mt-auto pt-5">
                  <ArrowLink href={r.link.href} label={r.link.label} />
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 13. Final CTA: one primary action; the offer card has the single Claim button */}
      <section aria-labelledby="mt-final-title" className="bg-white">
        <Container className="pb-16 sm:pb-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="mt-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {mtFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{mtFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={mtFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {mtFinal.primary.label}
                  </Link>
                  <Link href={mtFinal.secondary.href} className="btn btn-outline-light">
                    {mtFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="mt-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="mt-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {mtFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{mtFinal.offer.text}</p>
                <Link href={mtFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {mtFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
