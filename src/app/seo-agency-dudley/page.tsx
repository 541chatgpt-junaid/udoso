import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  dudleyAnswer,
  dudleyChecklist,
  dudleyFaqs,
  dudleyFinal,
  dudleyHero,
  dudleyHow,
  dudleyIncludes,
  dudleyLocal,
  dudleyMeta,
  dudleyPricing,
  dudleyRelated,
  dudleyTowns,
  dudleyTrust,
  dudleyWho,
} from "@/content/seoDudleyPage";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  graph,
  leadershipSchema,
  personId,
  orgId,
  organizationSchema,
  pageMetadata,
  websiteId,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: dudleyMeta.title,
  description: dudleyMeta.description,
  path: dudleyMeta.path,
  ogTitle: dudleyMeta.ogTitle,
  ogDescription: dudleyMeta.ogDescription,
});

export default function SeoDudleyPage() {
  const author = siteConfig.leadership.find((p) => p.id === dudleyMeta.authorId);

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "SEO", path: "/services/seo/" },
    { name: "SEO Dudley", path: dudleyMeta.path },
  ];

  const pageId = absoluteUrl(`${dudleyMeta.path}#webpage`);
  const serviceId = absoluteUrl(`${dudleyMeta.path}#service`);
  const dudleyPlace = {
    "@type": "City",
    name: "Dudley",
    containedInPlace: { "@type": "AdministrativeArea", name: "West Midlands" },
  };

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: siteConfig.name, url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": pageId,
      name: dudleyMeta.title,
      description: dudleyMeta.description,
      url: absoluteUrl(dudleyMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": serviceId },
      dateModified: dudleyMeta.updated,
      ...(author ? { author: { "@id": personId(author.id) }, reviewedBy: { "@id": personId(author.id) } } : {}),
      inLanguage: "en-GB",
      // Points AI and voice answers at the short, self-contained answer blocks.
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#dudley-answer-text", "#dudley-facts"] },
    },
    {
      "@type": "Service",
      "@id": serviceId,
      name: "SEO Services in Dudley",
      serviceType: "Search engine optimisation",
      description: dudleyAnswer.answer,
      url: absoluteUrl(dudleyMeta.path),
      provider: { "@id": orgId() },
      areaServed: [
        dudleyPlace,
        ...dudleyLocal.areas
          .filter((a) => a !== "Dudley town centre")
          .map((name) => ({ "@type": "Place", name: `${name}, Dudley` })),
      ],
      audience: { "@type": "BusinessAudience", name: "Businesses in the Dudley borough" },
    },
    {
      "@type": "HowTo",
      name: dudleyChecklist.heading,
      description: dudleyChecklist.intro,
      step: dudleyChecklist.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.text,
      })),
    },
    ...leadershipSchema(),
    breadcrumbSchema(crumbs),
    faqSchema(dudleyFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero */}
      <section aria-labelledby="dudley-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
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
              <Eyebrow>{dudleyHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="dudley-hero-title"
              className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {dudleyHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {dudleyHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={dudleyHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {dudleyHero.primary.label}
              </Link>
              <Link href={dudleyHero.secondary.href} className="btn btn-outline-light">
                {dudleyHero.secondary.label}
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/75">
              {author && (
                <>
                  Written by{" "}
                  <Link href={`/about/#${author.id}`} className="font-semibold text-white underline-offset-4 hover:underline">
                    {author.name}
                  </Link>
                  , {author.role} of {siteConfig.name} ·{" "}
                </>
              )}
              Last updated: {dudleyMeta.updatedLabel}
            </p>
          </div>

          <aside aria-label={dudleyHero.panelTitle} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="pin" width={18} height={18} />
              {dudleyHero.panelTitle}
            </p>
            <ul className="mt-4 space-y-3">
              {dudleyHero.panel.map((item) => (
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

      {/* 2. Direct answer + key facts (snippet / AI answer target) */}
      <section aria-labelledby="dudley-answer-title" className="bg-white">
        <Container className="grid items-start gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="dudley-answer-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {dudleyAnswer.heading}
            </h2>
            <p id="dudley-answer-text" className="mt-5 text-lg leading-relaxed">
              {dudleyAnswer.answer}
            </p>
          </div>
          <div id="dudley-facts" className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <Icon name="clipboard" gradient width={26} height={26} />
              {dudleyAnswer.factsTitle}
            </h3>
            <dl className="mt-5 divide-y divide-brand/10">
              {dudleyAnswer.facts.map((f) => (
                <div key={f.label} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="font-heading font-bold text-ink">{f.label}</dt>
                  <dd className="leading-relaxed">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 3. Local search in Dudley + areas */}
      <section aria-labelledby="dudley-local-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto max-w-4xl p-7 sm:p-10">
            <div className="flex gap-5">
              <span className="hidden sm:block">
                <FeatureIcon name="pin" size={44} />
              </span>
              <div>
                <h2 id="dudley-local-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                  {dudleyLocal.heading}
                </h2>
                <div className="mt-4 space-y-3 text-lg leading-relaxed">
                  {dudleyLocal.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
            <h3 className="mt-8 text-xl font-bold">{dudleyLocal.areasTitle}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {dudleyLocal.areas.map((a) => (
                <li key={a} className="badge badge-light">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px]">{dudleyLocal.areasNote}</p>
          </div>
        </Container>
      </section>

      {/* 3b. Town-by-town SEO (Halesowen, Stourbridge, Brierley Hill...) */}
      <section aria-labelledby="dudley-towns-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-towns-title" title={dudleyTowns.heading} center>
            <p>{dudleyTowns.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {dudleyTowns.towns.map((t) => (
              <article key={t.name} className="card p-6 sm:p-7">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <Icon name="pin" gradient width={22} height={22} />
                  {t.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed">{t.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. What is included */}
      <section aria-labelledby="dudley-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-includes-title" title={dudleyIncludes.heading} center>
            <p>{dudleyIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {dudleyIncludes.items.map((it, i) => (
              <article key={it.title} className={`card p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Who it is for */}
      <section aria-labelledby="dudley-who-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="target" size={44} />
            </span>
            <div>
              <h2 id="dudley-who-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {dudleyWho.heading}
              </h2>
              <p className="mt-4 text-lg leading-relaxed">{dudleyWho.intro}</p>
              <div className="mt-5 text-lg">
                <CheckList items={dudleyWho.items} />
              </div>
              <p className="mt-5 leading-relaxed">{dudleyWho.note}</p>
              <p className="mt-4">
                <Link href={dudleyWho.link.href} className="link">
                  {dudleyWho.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Local SEO checklist (ordered list: featured snippet / HowTo target) */}
      <section aria-labelledby="dudley-checklist-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-checklist-title" title={dudleyChecklist.heading} center>
            <p>{dudleyChecklist.intro}</p>
          </SectionIntro>
          <ol className="mx-auto mt-10 max-w-3xl space-y-4">
            {dudleyChecklist.steps.map((s, i) => (
              <li key={s.title} className="card flex gap-4 p-5 sm:p-6">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-lg font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7. Pricing */}
      <section aria-labelledby="dudley-pricing-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto grid max-w-5xl gap-8 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <FeatureIcon name="chart" size={40} />
              <h2 id="dudley-pricing-title" className="mt-3 text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {dudleyPricing.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {dudleyPricing.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div>
              <p className="font-heading font-bold text-ink">{dudleyPricing.listTitle}</p>
              <div className="mt-3">
                <CheckList items={dudleyPricing.factors} />
              </div>
              <p className="mt-5">
                <Link href={dudleyPricing.costGuide.href} className="link">
                  {dudleyPricing.costGuide.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. How it works */}
      <section aria-labelledby="dudley-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-how-title" title={dudleyHow.heading} center>
            <p>{dudleyHow.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {dudleyHow.steps.map((step) => (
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

      {/* 9. Trust (E-E-A-T) */}
      <section aria-labelledby="dudley-trust-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-trust-title" title={dudleyTrust.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dudleyTrust.items.map((t) => (
              <article key={t.title} className="card p-6">
                <FeatureIcon name={t.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{t.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. FAQs (answers stay in the markup when collapsed; schema matches) */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Dudley SEO FAQs" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={dudleyFaqs} />
          </div>
        </Container>
      </section>

      {/* 11. Related services */}
      <section aria-labelledby="dudley-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="dudley-related-title" title={dudleyRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dudleyRelated.items.map((r) => (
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
          <nav aria-labelledby="dudley-other-areas-title" className="mx-auto mt-10 max-w-4xl text-center">
            <h3 id="dudley-other-areas-title" className="text-lg font-bold">
              {dudleyTowns.otherAreasTitle}
            </h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-2.5">
              {dudleyTowns.otherAreas.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="badge badge-light hover:underline">
                    {a.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* 12. Final CTA */}
      <section aria-labelledby="dudley-final-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
              <div>
                <h2 id="dudley-final-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {dudleyFinal.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{dudleyFinal.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={dudleyFinal.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {dudleyFinal.primary.label}
                  </Link>
                  <Link href={dudleyFinal.secondary.href} className="btn btn-outline-light">
                    {dudleyFinal.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="dudley-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="dudley-offer-title" className="mt-3 text-xl font-extrabold text-white">
                  {dudleyFinal.offer.title}
                </h3>
                <p className="mt-2 leading-relaxed">{dudleyFinal.offer.text}</p>
                <Link href={dudleyFinal.offer.button.href} className="btn btn-outline-light btn-sm mt-5 w-full">
                  <Icon name="gift" width={20} height={20} />
                  {dudleyFinal.offer.button.label}
                </Link>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
