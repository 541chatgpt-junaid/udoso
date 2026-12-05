import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, CheckList, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  combine,
  compare,
  directAnswers,
  finalCta,
  hero,
  howItWorks,
  offer,
  serviceSections,
  servicesFaqs,
  servicesMeta,
  why,
} from "@/content/servicesPage";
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
  title: servicesMeta.title,
  description: servicesMeta.description,
  path: "/services/",
  ogTitle: servicesMeta.ogTitle,
  ogDescription: servicesMeta.ogDescription,
});

/**
 * Branded illustrative panel used in place of a service image.
 * No branded image asset exists for these file names, so a coded purple gradient panel with the
 * service icon and label is shown instead (no stock photo, no numbers, rankings or results).
 * It reserves its own space (aspect 3:2, matching the 1200 × 800 plan) so nothing shifts.
 */
function ServiceVisual({ icon, label, alt }: { icon: IconKey; label: string; alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="bg-dark-gradient relative aspect-[3/2] w-full overflow-hidden rounded-2xl shadow-lift"
    >
      <HeroGlow sparks={false} />
      <div aria-hidden="true" className="relative flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white sm:h-24 sm:w-24">
          <Icon name={icon} width={44} height={44} strokeWidth={1.6} />
        </span>
        <span className="font-heading text-xl font-extrabold text-white sm:text-2xl">{label}</span>
        <span className="flex gap-1.5">
          <span className="h-1.5 w-10 rounded-full bg-brand" />
          <span className="h-1.5 w-10 rounded-full bg-violet" />
          <span className="h-1.5 w-10 rounded-full bg-magenta" />
        </span>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl("/services/#webpage"),
      name: servicesMeta.title,
      description: servicesMeta.description,
      url: absoluteUrl("/services/"),
      isPartOf: { "@id": websiteId() },
      about: { "@id": orgId() },
      inLanguage: "en-GB",
    },
    breadcrumbSchema(crumbs),
    {
      "@type": "ItemList",
      name: "udoso digital marketing services",
      itemListElement: serviceSections.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.heading,
        url: absoluteUrl(s.canonicalPath),
      })),
    },
    faqSchema(servicesFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, entity sentence, CTAs (left) and service index (right) */}
      <section aria-labelledby="services-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/85">
                <li>
                  <Link href="/" className="hover:text-white hover:underline underline-offset-4">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <span aria-current="page" className="text-white">
                    Services
                  </span>
                </li>
              </ol>
            </nav>
            <div className="mt-6">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="services-hero-title"
              className="mt-5 text-[2.5rem] font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              {hero.h1}
            </h1>
            <div className="mt-5 max-w-2xl space-y-3 text-lg leading-relaxed">
              {hero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={hero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn-outline-light">
                {hero.secondary.label}
              </Link>
            </div>
          </div>

          <nav aria-label="Service index" className="rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur sm:p-4">
            <ul className="divide-y divide-white/10">
              {serviceSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex min-h-14 items-center gap-4 rounded-xl px-3 py-3 font-heading text-lg font-bold text-white hover:bg-white/10"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                      <Icon name={s.icon} width={22} height={22} />
                    </span>
                    <span className="flex-1">{s.indexLabel}</span>
                    <Icon name="arrow" width={20} height={20} className="rotate-90 text-white/70 group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* 2. Direct answers */}
      <section aria-label="Direct answers" className="bg-white">
        <Container className="grid gap-5 py-14 sm:py-16 lg:grid-cols-2">
          {directAnswers.map((a, i) => (
            <div key={a.question} className="card p-6 sm:p-8">
              <h2 id={`answer-${i}`} className="text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
                {a.question}
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed">
                {a.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* 3. Five service sections (one descriptive link each; H2s are plain text) */}
      <div className="bg-mist">
        {serviceSections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-24">
            <Container className={`grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-2 lg:gap-14 ${i > 0 ? "border-t border-brand/10" : ""}`}>
              <div className={i % 2 ? "lg:order-2" : ""}>
                <FeatureIcon name={s.icon} size={44} />
                <h2 id={`${s.id}-title`} className="mt-3 text-[1.75rem] font-extrabold leading-tight sm:text-[2.25rem]">
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-3 text-lg leading-relaxed">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <p className="mt-5 font-heading font-bold text-ink">Includes:</p>
                <div className="mt-3">
                  <CheckList items={s.includes} />
                </div>
                <p className="mt-5 leading-relaxed">
                  <strong className="font-semibold text-ink">Best for:</strong> {s.bestFor}
                </p>
                <Link href={s.link.href} className="btn btn-outline mt-6">
                  {s.link.label}
                  <Icon name="arrow" width={20} height={20} />
                </Link>
              </div>
              <ServiceVisual icon={s.icon} label={s.indexLabel} alt={s.visual.alt} />
            </Container>
          </section>
        ))}
      </div>

      {/* 4. Which service (comparison table) */}
      <section id="compare-services" aria-labelledby="compare-title" className="scroll-mt-24 bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="compare-title" title={compare.heading} center />
          <div className="card mx-auto mt-10 max-w-4xl overflow-hidden">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">Match your business goal to the best starting service</caption>
              <thead className="bg-brand-gradient-text text-white">
                <tr>
                  <th scope="col" className="w-[60%] px-4 py-4 font-heading text-[1.1875rem] font-bold sm:px-6">
                    Your goal
                  </th>
                  <th scope="col" className="px-4 py-4 font-heading text-[1.1875rem] font-bold sm:px-6">
                    Best starting service
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand/10">
                {compare.rows.map((row) => (
                  <tr key={row.service}>
                    <td className="px-4 py-4 align-top sm:px-6">{row.goal}</td>
                    <td className="px-4 py-4 align-top font-semibold text-ink sm:px-6">
                      <a href={row.anchor} className="link">
                        {row.service}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed">{compare.note}</p>
        </Container>
      </section>

      {/* 5. Combine services */}
      <section aria-labelledby="combine-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto max-w-4xl p-7 sm:p-10">
            <div className="flex items-start gap-4">
              <span className="hidden sm:block">
                <FeatureIcon name="layers" size={44} />
              </span>
              <div>
                <h2 id="combine-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                  {combine.heading}
                </h2>
                <div className="mt-4 space-y-3 text-lg leading-relaxed">
                  {combine.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. How it works */}
      <section aria-labelledby="how-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="how-title" title={howItWorks.heading} center />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.steps.map((step) => (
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

      {/* 7. Why udoso */}
      <section aria-labelledby="why-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="why-title" title={why.heading} center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.items.map((w) => (
              <div key={w.title} className="card p-6">
                <FeatureIcon name={w.icon} size={44} />
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Christmas offer */}
      <section aria-labelledby="offer-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.6fr_auto]">
              <div>
                <h2 id="offer-title" className="text-3xl font-extrabold leading-tight text-white sm:text-[2.25rem]">
                  {offer.heading}
                </h2>
                <div className="mt-4 max-w-3xl space-y-3 text-lg leading-relaxed">
                  {offer.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <Link href={offer.button.href} className="btn btn-primary btn-lg">
                <Icon name="gift" width={24} height={24} />
                {offer.button.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FAQs (centred; FAQPage schema uses exactly these questions and answers) */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="faq-title" title="Frequently Asked Questions" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={servicesFaqs} />
          </div>
        </Container>
      </section>

      {/* 10. Final CTA (no "View Services": it would link back to this page) */}
      <section aria-labelledby="final-cta-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-center text-white/85 shadow-lift sm:p-12">
            <HeroGlow sparks={false} />
            <div className="relative mx-auto max-w-2xl">
              <h2 id="final-cta-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {finalCta.heading}
              </h2>
              <p className="mt-4 text-lg leading-relaxed">{finalCta.text}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href={finalCta.primary.href} className="btn btn-primary">
                  <Icon name="arrow" width={22} height={22} />
                  {finalCta.primary.label}
                </Link>
                <Link href={finalCta.secondary.href} className="btn btn-outline-light">
                  {finalCta.secondary.label}
                </Link>
              </div>
              <CallWhatsAppLine className="mt-5" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
