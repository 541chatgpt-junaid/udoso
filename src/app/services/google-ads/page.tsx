import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  gaAccount,
  gaCosts,
  gaDirect,
  gaFaqs,
  gaFinal,
  gaHero,
  gaHow,
  gaIncludes,
  gaLanding,
  gaMeta,
  gaNeed,
  gaRelated,
  gaReporting,
  gaWho,
} from "@/content/googleAdsPage";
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
  title: gaMeta.title,
  description: gaMeta.description,
  path: gaMeta.path,
  ogTitle: gaMeta.ogTitle,
  ogDescription: gaMeta.ogDescription,
});

/*
 * Visuals: the planned assets (google-ads-services-uk.webp, google-ads-campaign-planning-uk.webp,
 * google-ads-reporting-example.webp) do not exist, and the old stock dashboard photo showed campaign
 * figures, so it is no longer used. Coded panels with labels only: no figures, results or team claims.
 */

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

export default function GoogleAdsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "Google Ads", path: gaMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${gaMeta.path}#webpage`),
      name: gaMeta.title,
      description: gaMeta.description,
      url: absoluteUrl(gaMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${gaMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": absoluteUrl(`${gaMeta.path}#service`),
      name: "Google Ads Services UK",
      serviceType: "Google Ads management",
      description: gaMeta.description,
      url: absoluteUrl(gaMeta.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    breadcrumbSchema(crumbs),
    faqSchema(gaFaqs),
  );

  // FAQs in two columns on desktop (all nine stay in one FAQPage schema).
  const half = Math.ceil(gaFaqs.length / 2);

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, entity + no-guarantee sentences, CTAs (left) and cost panel (right) */}
      <section aria-labelledby="ga-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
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
              <Eyebrow>{gaHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="ga-hero-title"
              className="mt-4 text-[2.3rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {gaHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {gaHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={gaHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {gaHero.primary.label}
              </Link>
              <Link href={gaHero.secondary.href} className="btn btn-outline-light">
                {gaHero.secondary.label}
              </Link>
            </div>
          </div>

          <aside aria-label={gaHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="clipboard" width={18} height={18} />
              Cost summary
            </p>
            <ul className="mt-4 space-y-3">
              {gaHero.panel.map((item) => (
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
          <TextCard id="ga-what-title" icon="target" heading={gaDirect.heading} paragraphs={gaDirect.paragraphs} />
          <TextCard id="ga-who-title" icon="pin" heading={gaWho.heading} paragraphs={gaWho.paragraphs}>
            <p className="mt-5">
              <ArrowLink href={gaWho.link.href} label={gaWho.link.label} />
            </p>
          </TextCard>
        </Container>
      </div>

      {/* 4. What is included (each item with its short description; five equal cards) */}
      <section aria-labelledby="ga-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ga-includes-title" title={gaIncludes.heading} center>
            <p>{gaIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {gaIncludes.items.map((it, i) => (
              <article key={it.title} className={`card p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Landing page requirements (+ Web Development link and planning visual) */}
      <section aria-labelledby="ga-landing-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="ga-landing-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {gaLanding.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {gaLanding.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <ArrowLink href={gaLanding.link.href} label={gaLanding.link.label} className="text-lg" />
            </p>
          </div>
          <ChecklistVisual alt={gaLanding.visualAlt} title="Campaign planning" icon="search" rows={gaLanding.checklist} />
        </Container>
      </section>

      {/* 6. Costs and ad spend */}
      <section aria-labelledby="ga-costs-title" className="bg-mist">
        <Container className="grid items-start gap-8 py-14 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div>
            <h2 id="ga-costs-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {gaCosts.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {gaCosts.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 text-lg">
              <Link href={gaCosts.costGuide.href} className="link">
                {gaCosts.costGuide.label}
                <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="font-heading text-lg font-bold text-ink">{gaCosts.listTitle}</p>
            <div className="mt-4">
              <CheckList items={gaCosts.factors} />
            </div>
          </div>
        </Container>
      </section>

      {/* 7 + 8. What we need from you, and account access and ownership */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="ga-need-title" icon="clipboard" heading={gaNeed.heading} paragraphs={gaNeed.paragraphs} />
          <TextCard id="ga-account-title" icon="layers" heading={gaAccount.heading} paragraphs={gaAccount.paragraphs} />
        </Container>
      </div>

      {/* 9. How it works (step number shown once, in the heading) */}
      <section aria-labelledby="ga-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ga-how-title" title={gaHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {gaHow.steps.map((step) => (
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
      <section aria-labelledby="ga-reporting-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="ga-reporting-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {gaReporting.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {gaReporting.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <ArrowLink href={gaReporting.link.href} label={gaReporting.link.label} className="text-lg" />
            </p>
          </div>
          <ChecklistVisual alt={gaReporting.visualAlt} title="Google Ads report" icon="chart" rows={gaReporting.visualRows} tag="Example" />
        </Container>
      </section>

      {/* 11. FAQs: two columns on desktop; answers stay in the markup when collapsed; schema matches */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Google Ads FAQs" center />
          <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
            <FaqAccordion faqs={gaFaqs.slice(0, half)} />
            <FaqAccordion faqs={gaFaqs.slice(half)} defaultOpen={null} />
          </div>
        </Container>
      </section>

      {/* 12. Related services */}
      <section aria-labelledby="ga-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ga-related-title" title={gaRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gaRelated.items.map((r) => (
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
      <section aria-labelledby="ga-final-title" className="bg-white">
        <Container className="pb-16 sm:pb-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="ga-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {gaFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{gaFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={gaFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {gaFinal.primary.label}
                  </Link>
                  <Link href={gaFinal.secondary.href} className="btn btn-outline-light">
                    {gaFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="ga-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="ga-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {gaFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{gaFinal.offer.text}</p>
                <Link href={gaFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {gaFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
