import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  maAfter,
  maDirect,
  maFaqs,
  maFinal,
  maHero,
  maHow,
  maIncludes,
  maMeta,
  maNeed,
  maPricing,
  maRelated,
  maStores,
  maTesting,
  maTypes,
  maWho,
} from "@/content/mobileAppPage";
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
  title: maMeta.title,
  description: maMeta.description,
  path: maMeta.path,
  ogTitle: maMeta.ogTitle,
  ogDescription: maMeta.ogDescription,
});

/*
 * Visuals: no real app screenshots exist in the repository (mobile-app-development-uk.webp is a stock
 * photo, and business-app-types-uk.webp / mobile-app-build-process.webp do not exist). The hero uses
 * coded example phone screens, clearly labelled as examples; nothing here is client work.
 */

function PhoneScreen({ title, children, cta }: { title: string; children: React.ReactNode; cta: string }) {
  return (
    <div className="flex w-full flex-col rounded-[1.6rem] border-[5px] border-ink bg-white p-2.5 shadow-lift sm:p-3">
      <span className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-ink/15" />
      <p className="font-heading text-[12px] font-extrabold text-ink sm:text-sm">{title}</p>
      <div className="mt-2 flex-1">{children}</div>
      <span className="mt-3 rounded-full bg-brand px-2 py-1.5 text-center font-heading text-[10px] font-bold text-white sm:text-[11px]">
        {cta}
      </span>
    </div>
  );
}

function ExampleAppScreens() {
  return (
    <div role="img" aria-label={maHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur sm:p-6">
      <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
        <Icon name="phone" width={18} height={18} />
        {maHero.panelLabel}
      </p>
      <div aria-hidden="true" className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-4">
        <PhoneScreen title="Booking" cta="Book">
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className={`h-3 rounded ${i === 6 ? "bg-brand" : "bg-mist"}`} />
            ))}
          </div>
          <div className="mt-2 space-y-1">
            <span className="block h-3 rounded-full bg-mist" />
            <span className="block h-3 rounded-full border border-violet bg-white" />
            <span className="block h-3 rounded-full bg-mist" />
          </div>
        </PhoneScreen>
        <PhoneScreen title="Ordering" cta="Order">
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1.5">
                <span className="h-6 w-6 shrink-0 rounded-md bg-brand-gradient" />
                <span className="flex-1 space-y-1">
                  <span className="block h-1.5 rounded-full bg-ink/15" />
                  <span className="block h-1.5 w-2/3 rounded-full bg-mist" />
                </span>
              </div>
            ))}
          </div>
        </PhoneScreen>
        <PhoneScreen title="Account" cta="Contact">
          <span className="mx-auto block h-8 w-8 rounded-full bg-brand-gradient" />
          <div className="mt-2 space-y-1">
            <span className="block h-1.5 rounded-full bg-ink/15" />
            <span className="block h-1.5 w-3/4 rounded-full bg-mist" />
            <span className="block h-1.5 w-1/2 rounded-full bg-mist" />
          </div>
        </PhoneScreen>
      </div>
      <p aria-hidden="true" className="mt-4 text-center text-[13px] text-white/85">
        Booking · Ordering · Account
      </p>
    </div>
  );
}

/** Process visual (plan file mobile-app-build-process.webp does not exist): coded panel, plan alt text. */
function ProcessVisual() {
  return (
    <div
      role="img"
      aria-label={maDirect.processAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <ol aria-hidden="true" className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {maHow.steps.map((s, i) => (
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

function TextCard({
  id,
  icon,
  heading,
  paragraphs,
}: {
  id: string;
  icon: IconKey;
  heading: string;
  paragraphs: string[];
}) {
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
    </section>
  );
}

export default function MobileAppDevelopmentPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "Mobile App Development", path: maMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${maMeta.path}#webpage`),
      name: maMeta.title,
      description: maMeta.description,
      url: absoluteUrl(maMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${maMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": absoluteUrl(`${maMeta.path}#service`),
      name: "Mobile App Development Services UK",
      serviceType: "Mobile app development",
      description: maMeta.description,
      url: absoluteUrl(maMeta.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    breadcrumbSchema(crumbs),
    faqSchema(maFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, direct intro, CTAs (left) and labelled example app screens (right). No offer wording. */}
      <section aria-labelledby="ma-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-8 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/85">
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
            <div className="mt-4 sm:mt-6">
              <Eyebrow>{maHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="ma-hero-title"
              className="mt-4 text-[2.1rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.25rem]"
            >
              {maHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {maHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={maHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {maHero.primary.label}
              </Link>
              <Link href={maHero.secondary.href} className="btn btn-outline-light">
                {maHero.secondary.label}
              </Link>
            </div>
          </div>
          <ExampleAppScreens />
        </Container>
      </section>

      {/* 2. Direct answer (balanced with the process visual) */}
      <section aria-labelledby="ma-what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="ma-what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {maDirect.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {maDirect.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ProcessVisual />
        </Container>
      </section>

      {/* 3. Who this is for */}
      <section aria-labelledby="ma-who-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="target" size={44} />
            </span>
            <div>
              <h2 id="ma-who-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {maWho.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {maWho.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Apps we can build */}
      <section aria-labelledby="ma-types-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ma-types-title" title={maTypes.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {maTypes.items.map((t) => (
              <article key={t.title} className="card p-6">
                <FeatureIcon name={t.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{t.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. What is included */}
      <section aria-labelledby="ma-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ma-includes-title" title={maIncludes.heading} center>
            <p>{maIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {maIncludes.items.map((it, i) => (
              <article key={it.title} className={`card p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 + 7. What we need from you, and how pricing works */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="ma-need-title" icon="clipboard" heading={maNeed.heading} paragraphs={maNeed.paragraphs} />
          <section aria-labelledby="ma-pricing-title" className="card p-6 sm:p-8">
            <FeatureIcon name="chart" size={40} />
            <h2 id="ma-pricing-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
              {maPricing.heading}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed">
              {maPricing.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-4">
              <Link href={maPricing.costGuide.href} className="link">
                {maPricing.costGuide.label}
                <span aria-hidden="true">&nbsp;→</span>
              </Link>
            </p>
            <p className="mt-5 font-heading font-bold text-ink">{maPricing.listTitle}</p>
            <div className="mt-3">
              <CheckList items={maPricing.factors} />
            </div>
          </section>
        </Container>
      </div>

      {/* 8. How it works (full-width heading: no empty left column) */}
      <section aria-labelledby="ma-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ma-how-title" title={maHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {maHow.steps.map((step) => (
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

      {/* 9 + 10. Testing and approval, App Store and Google Play launch */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <TextCard id="ma-testing-title" icon="check" heading={maTesting.heading} paragraphs={maTesting.paragraphs} />
          <TextCard id="ma-stores-title" icon="phone" heading={maStores.heading} paragraphs={maStores.paragraphs} />
        </Container>
      </div>

      {/* 11. After launch */}
      <section aria-labelledby="ma-after-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="layers" size={44} />
            </span>
            <div>
              <h2 id="ma-after-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {maAfter.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {maAfter.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 12. FAQs (full-width heading; answers stay in the markup when collapsed; schema matches) */}
      <section aria-labelledby="faq-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Mobile App Development FAQs" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={maFaqs} />
          </div>
        </Container>
      </section>

      {/* 13. Related services */}
      <section aria-labelledby="ma-related-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="ma-related-title" title={maRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {maRelated.items.map((r) => (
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

      {/* 14. Final CTA: one primary action; the offer card has the single Claim button */}
      <section aria-labelledby="ma-final-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="ma-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {maFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{maFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={maFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {maFinal.primary.label}
                  </Link>
                  <Link href={maFinal.secondary.href} className="btn btn-outline-light">
                    {maFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="ma-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="ma-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {maFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{maFinal.offer.text}</p>
                <Link href={maFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {maFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
