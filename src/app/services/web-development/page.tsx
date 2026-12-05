import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  wdAfter,
  wdDemos,
  wdDirect,
  wdFaqs,
  wdFinal,
  wdHero,
  wdHow,
  wdIncludes,
  wdMeta,
  wdNeed,
  wdPricing,
  wdRelated,
  wdTypes,
  wdWho,
} from "@/content/webDevelopmentPage";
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
  title: wdMeta.title,
  description: wdMeta.description,
  path: wdMeta.path,
  ogTitle: wdMeta.ogTitle,
  ogDescription: wdMeta.ogDescription,
});

/**
 * Process visual (plan file website-build-process.webp does not exist): a coded, branded panel
 * using the plan's alt text. No numbers, results or stock screens.
 */
function ProcessVisual() {
  return (
    <div
      role="img"
      aria-label={wdDirect.processAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <ol aria-hidden="true" className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {wdHow.steps.map((s, i) => (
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

export default function WebDevelopmentPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: "Web Development", path: wdMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${wdMeta.path}#webpage`),
      name: wdMeta.title,
      description: wdMeta.description,
      url: absoluteUrl(wdMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${wdMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": absoluteUrl(`${wdMeta.path}#service`),
      name: "Web Development Services UK",
      serviceType: "Web development",
      description: wdMeta.description,
      url: absoluteUrl(wdMeta.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    breadcrumbSchema(crumbs),
    faqSchema(wdFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, direct intro, CTAs (left) and what-you-get panel (right). No offer wording here. */}
      <section aria-labelledby="wd-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-8 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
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
              <Eyebrow>{wdHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="wd-hero-title"
              className="mt-4 text-[2.25rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {wdHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {wdHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={wdHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {wdHero.primary.label}
              </Link>
              <Link href={wdHero.secondary.href} className="btn btn-outline-light">
                {wdHero.secondary.label}
              </Link>
            </div>
          </div>

          {/* What-you-get panel (coded; plan alt text used as its label). */}
          <aside aria-label={wdHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-magenta" />
              <span className="h-2.5 w-2.5 rounded-full bg-violet" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
              <span className="ml-3 h-2 flex-1 rounded-full bg-white/10" />
            </div>
            <p className="mt-4 font-heading text-sm font-bold uppercase tracking-wider text-white/85">What you get</p>
            <ul className="mt-3 space-y-3">
              {wdHero.panel.map((item) => (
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
      <section aria-labelledby="wd-what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="wd-what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {wdDirect.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {wdDirect.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ProcessVisual />
        </Container>
      </section>

      {/* 3. Who this is for */}
      <section aria-labelledby="wd-who-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="target" size={44} />
            </span>
            <div>
              <h2 id="wd-who-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {wdWho.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {wdWho.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Website types */}
      <section aria-labelledby="wd-types-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="wd-types-title" title={wdTypes.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wdTypes.items.map((t) => (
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
      <section aria-labelledby="wd-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="wd-includes-title" title={wdIncludes.heading} center>
            <p>{wdIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {wdIncludes.items.map((it, i) => (
              <article key={it.title} className={`card flex flex-col p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
                {it.link && (
                  <p className="mt-auto pt-4">
                    <Link href={it.link.href} className="link">
                      {it.link.label}
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 6 + 7. What we need from you, and how pricing works (side by side on desktop) */}
      <div className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-2">
          <section aria-labelledby="wd-need-title" className="card p-6 sm:p-8">
            <FeatureIcon name="clipboard" size={40} />
            <h2 id="wd-need-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
              {wdNeed.heading}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed">
              {wdNeed.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
          <section aria-labelledby="wd-pricing-title" className="card p-6 sm:p-8">
            <FeatureIcon name="chart" size={40} />
            <h2 id="wd-pricing-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
              {wdPricing.heading}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed">
              {wdPricing.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 font-heading font-bold text-ink">{wdPricing.listTitle}</p>
            <div className="mt-3">
              <CheckList items={wdPricing.factors} />
            </div>
          </section>
        </Container>
      </div>

      {/* 8. How it works */}
      <section aria-labelledby="wd-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="wd-how-title" title={wdHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {wdHow.steps.map((step) => (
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

      {/* 9. Website demos (verified URLs, real screenshots, labelled as demos) */}
      <section aria-labelledby="wd-demos-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="wd-demos-title" title={wdDemos.heading} center>
            <p>{wdDemos.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wdDemos.items.map((d) => (
              <article key={d.url} className="card flex flex-col overflow-hidden">
                <Image
                  src={d.screenshot}
                  alt={`Screenshot of the ${d.name} demo website homepage`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full border-b border-brand/10"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="badge badge-light self-start text-sm">{wdDemos.badge}</p>
                  <h3 className="mt-3 text-xl font-bold">{d.name}</h3>
                  <p className="mt-1 leading-relaxed">{d.text}</p>
                  <p className="mt-auto pt-5">
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
                      {wdDemos.cardLink}
                      <Icon name="arrow" width={18} height={18} />
                      <span className="sr-only">: {d.name} (opens in a new tab)</span>
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href={wdDemos.button.href} className="btn btn-outline">
              {wdDemos.button.label}
              <Icon name="arrow" width={20} height={20} />
            </Link>
          </p>
        </Container>
      </section>

      {/* 10. After launch */}
      <section aria-labelledby="wd-after-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="check" size={44} />
            </span>
            <div>
              <h2 id="wd-after-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {wdAfter.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {wdAfter.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 11. FAQs (answers stay in the markup when collapsed; FAQPage schema matches) */}
      <section aria-labelledby="faq-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Web Development FAQs" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={wdFaqs} />
          </div>
        </Container>
      </section>

      {/* 12. Related services */}
      <section aria-labelledby="wd-related-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="wd-related-title" title={wdRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wdRelated.items.map((r) => (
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

      {/* 13. Final CTA: one primary action; the offer card has the single Claim button */}
      <section aria-labelledby="wd-final-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="wd-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {wdFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{wdFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={wdFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {wdFinal.primary.label}
                  </Link>
                  <Link href={wdFinal.secondary.href} className="btn btn-outline-light">
                    {wdFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="wd-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="wd-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {wdFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{wdFinal.offer.text}</p>
                <Link href={wdFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {wdFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
