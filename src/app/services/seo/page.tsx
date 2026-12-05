import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  seoDirect,
  seoFaqs,
  seoFinal,
  seoHero,
  seoHow,
  seoIncludes,
  seoLocal,
  seoMeta,
  seoNeed,
  seoPricing,
  seoRelated,
  seoReporting,
  seoWho,
} from "@/content/seoPage";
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
  title: seoMeta.title,
  description: seoMeta.description,
  path: seoMeta.path,
  ogTitle: seoMeta.ogTitle,
  ogDescription: seoMeta.ogDescription,
});

/*
 * Visuals: the planned assets (seo-services-uk.webp, seo-audit-process-uk.webp,
 * seo-reporting-example.webp) do not exist, and the old analytics photo showed numbers, so it is
 * no longer used. Coded panels with labels only: no percentages, traffic numbers or growth charts.
 */

function ProcessVisual() {
  return (
    <div
      role="img"
      aria-label={seoDirect.processAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <ol aria-hidden="true" className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {seoHow.steps.map((s, i) => (
          <li key={s.short} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-3 sm:p-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
              <Icon name={s.icon} width={22} height={22} />
            </span>
            <span className="min-w-0">
              <span className="block font-heading text-xs font-bold uppercase tracking-wider text-white/70">Step {i + 1}</span>
              <span className="block font-heading text-base font-bold text-white sm:text-lg">{s.short}</span>
            </span>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="relative mt-5 flex gap-1.5">
        <span className="h-1.5 flex-1 rounded-full bg-brand" />
        <span className="h-1.5 flex-1 rounded-full bg-violet" />
        <span className="h-1.5 flex-1 rounded-full bg-magenta" />
      </div>
    </div>
  );
}

/** Example report summary: section labels only, no figures or client results. */
function ReportingVisual() {
  return (
    <div
      role="img"
      aria-label={seoReporting.visualAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <div aria-hidden="true" className="relative">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
              <Icon name="clipboard" width={24} height={24} />
            </span>
            <span className="font-heading text-lg font-bold text-white">Monthly SEO report</span>
          </span>
          <span className="rounded-full bg-brand px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-white">
            Example
          </span>
        </div>
        <ul className="mt-5 space-y-3">
          {seoReporting.visualRows.map((row) => (
            <li key={row} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="flex items-center gap-3 text-[15px] font-semibold text-white">
                <Icon name="check" width={18} height={18} strokeWidth={2.6} className="shrink-0 text-violet" />
                {row}
              </span>
              <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/15" />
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

export default function SeoPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "SEO", path: seoMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${seoMeta.path}#webpage`),
      name: seoMeta.title,
      description: seoMeta.description,
      url: absoluteUrl(seoMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${seoMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": absoluteUrl(`${seoMeta.path}#service`),
      name: "SEO Services UK",
      serviceType: "Search engine optimisation",
      description: seoMeta.description,
      url: absoluteUrl(seoMeta.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    breadcrumbSchema(crumbs),
    faqSchema(seoFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, entity sentence + no-guarantee sentence, CTAs (left) and included panel (right) */}
      <section aria-labelledby="seo-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-8 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
          <div>
            {/* Breadcrumb in full white for clear readability on the dark hero. */}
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
              <Eyebrow>{seoHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="seo-hero-title"
              className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {seoHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {seoHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={seoHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {seoHero.primary.label}
              </Link>
              <Link href={seoHero.secondary.href} className="btn btn-outline-light">
                {seoHero.secondary.label}
              </Link>
            </div>
          </div>

          <aside aria-label={seoHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="search" width={18} height={18} />
              Included
            </p>
            <ul className="mt-4 space-y-3">
              {seoHero.panel.map((item) => (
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

      {/* 2. Direct answer (balanced with the process visual) */}
      <section aria-labelledby="seo-what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="seo-what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {seoDirect.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {seoDirect.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ProcessVisual />
        </Container>
      </section>

      {/* 3. Who this is for (+ body link to Web Development) */}
      <section aria-labelledby="seo-who-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="target" size={44} />
            </span>
            <div>
              <h2 id="seo-who-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {seoWho.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {seoWho.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-5">
                <Link href={seoWho.link.href} className="link">
                  {seoWho.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. What is included (five equal cards, 3 + 2: no list ending far above a visual) */}
      <section aria-labelledby="seo-includes-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="seo-includes-title" title={seoIncludes.heading} center>
            <p>{seoIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {seoIncludes.items.map((it, i) => (
              <article key={it.title} className={`card p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Local SEO */}
      <section aria-labelledby="seo-local-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="pin" size={44} />
            </span>
            <div>
              <h2 id="seo-local-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {seoLocal.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {seoLocal.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-5">
                <Link href={seoLocal.link.href} className="link">
                  {seoLocal.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6 + 7. What we need from you, and how pricing works (its own clear panel) */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="seo-need-title" icon="clipboard" heading={seoNeed.heading} paragraphs={seoNeed.paragraphs} />
          <TextCard id="seo-pricing-title" icon="chart" heading={seoPricing.heading} paragraphs={seoPricing.paragraphs}>
            <p className="mt-5 font-heading font-bold text-ink">{seoPricing.listTitle}</p>
            <div className="mt-3">
              <CheckList items={seoPricing.factors} />
            </div>
            <p className="mt-5">
              <Link href={seoPricing.costGuide.href} className="link">
                {seoPricing.costGuide.label}
                <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
          </TextCard>
        </Container>
      </div>

      {/* 8. How it works */}
      <section aria-labelledby="seo-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="seo-how-title" title={seoHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {seoHow.steps.map((step) => (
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

      {/* 9. Reporting and honesty (+ body link to /work/) */}
      <section aria-labelledby="seo-reporting-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="seo-reporting-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {seoReporting.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {seoReporting.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <Link href={seoReporting.link.href} className="link text-lg">
                {seoReporting.link.label}
                <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
          </div>
          <ReportingVisual />
        </Container>
      </section>

      {/* 10. FAQs (full-width heading; answers stay in the markup when collapsed; schema matches) */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="SEO FAQs" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={seoFaqs} />
          </div>
        </Container>
      </section>

      {/* 11. Related services */}
      <section aria-labelledby="seo-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="seo-related-title" title={seoRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {seoRelated.items.map((r) => (
              <article key={r.title} className="card flex flex-col p-6">
                <FeatureIcon name={r.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{r.text}</p>
                <p className="mt-auto pt-5">
                  <Link href={r.link.href} className="link">
                    {r.link.label}
                    <span aria-hidden="true">&nbsp;→</span>
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 12. Final CTA: one primary action; the offer card has the single Claim button */}
      <section aria-labelledby="seo-final-title" className="bg-white">
        <Container className="pb-16 sm:pb-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="seo-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {seoFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{seoFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={seoFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {seoFinal.primary.label}
                  </Link>
                  <Link href={seoFinal.secondary.href} className="btn btn-outline-light">
                    {seoFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="seo-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="seo-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {seoFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{seoFinal.offer.text}</p>
                <Link href={seoFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {seoFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
