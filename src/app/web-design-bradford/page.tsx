import Link from "next/link";
import { DemoWebsites } from "@/components/DemoWebsites";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import { phoneE164, siteConfig } from "@/config/site";
import {
  bradfordDirect,
  bradfordFaqs,
  bradfordHero,
  bradfordHow,
  bradfordIncludes,
  bradfordLocal,
  bradfordMeta,
  bradfordPricing,
  bradfordRelated,
  bradfordWho,
} from "@/content/webDesignBradfordPage";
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
  title: bradfordMeta.title,
  description: bradfordMeta.description,
  path: bradfordMeta.path,
  ogTitle: bradfordMeta.ogTitle,
  ogDescription: bradfordMeta.ogDescription,
});

/** Local business node for the Bradford address. Only real details from the site config. */
function localBusinessSchema() {
  const a = siteConfig.addressParts;
  const node: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": absoluteUrl(`${bradfordMeta.path}#localbusiness`),
    name: "udoso — Web Design Bradford",
    url: absoluteUrl(bradfordMeta.path),
    image: absoluteUrl(siteConfig.ogImage),
    parentOrganization: { "@id": orgId() },
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      postalCode: a.postalCode,
      addressRegion: "West Yorkshire",
      addressCountry: a.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Bradford" },
      { "@type": "AdministrativeArea", name: "West Yorkshire" },
    ],
  };
  if (phoneE164) node.telephone = phoneE164;
  if (siteConfig.email) node.email = siteConfig.email;
  return node;
}

export default function WebDesignBradfordPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Web Design Bradford", path: bradfordMeta.path },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${bradfordMeta.path}#webpage`),
      name: bradfordMeta.title,
      description: bradfordMeta.description,
      url: absoluteUrl(bradfordMeta.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${bradfordMeta.path}#service`) },
      inLanguage: "en-GB",
    },
    localBusinessSchema(),
    {
      "@type": "Service",
      "@id": absoluteUrl(`${bradfordMeta.path}#service`),
      name: "Web Design Bradford",
      serviceType: "Website design and development",
      description: bradfordMeta.description,
      url: absoluteUrl(bradfordMeta.path),
      provider: { "@id": absoluteUrl(`${bradfordMeta.path}#localbusiness`) },
      areaServed: { "@type": "City", name: "Bradford" },
    },
    breadcrumbSchema(crumbs),
    faqSchema(bradfordFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero */}
      <section aria-labelledby="bradford-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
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
              <Eyebrow>{bradfordHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="bradford-hero-title"
              className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {bradfordHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {bradfordHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={bradfordHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {bradfordHero.primary.label}
              </Link>
              <a href={bradfordHero.secondary.href} className="btn btn-outline-light">
                {bradfordHero.secondary.label}
              </a>
            </div>
          </div>

          <aside aria-label={bradfordHero.panelAlt} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="pin" width={18} height={18} />
              Included
            </p>
            <ul className="mt-4 space-y-3">
              {bradfordHero.panel.map((item) => (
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

      {/* 2. Direct answer + who it is for */}
      <section aria-labelledby="bradford-direct-title" className="bg-white">
        <Container className="grid items-start gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="bradford-direct-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {bradfordDirect.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {bradfordDirect.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <section aria-labelledby="bradford-who-title" className="card p-6 sm:p-8">
            <FeatureIcon name="target" size={40} />
            <h2 id="bradford-who-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
              {bradfordWho.heading}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed">
              {bradfordWho.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-5">
              <CheckList items={bradfordWho.sectors} />
            </div>
          </section>
        </Container>
      </section>

      {/* 3. What is included */}
      <section aria-labelledby="bradford-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="bradford-includes-title" title={bradfordIncludes.heading} center>
            <p>{bradfordIncludes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bradfordIncludes.items.map((it) => (
              <article key={it.title} className="card p-6">
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Local SEO */}
      <section aria-labelledby="bradford-local-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto flex max-w-4xl gap-5 p-7 sm:p-10">
            <span className="hidden sm:block">
              <FeatureIcon name="pin" size={44} />
            </span>
            <div>
              <h2 id="bradford-local-title" className="text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
                {bradfordLocal.heading}
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                {bradfordLocal.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-5">
                <Link href={bradfordLocal.link.href} className="link">
                  {bradfordLocal.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Websites we built (demos, clearly labelled) */}
      <DemoWebsites />

      {/* 6. How it works */}
      <section aria-labelledby="bradford-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="bradford-how-title" title={bradfordHow.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {bradfordHow.steps.map((step) => (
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

      {/* 7. Pricing */}
      <section aria-labelledby="bradford-pricing-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto max-w-4xl p-7 sm:p-10">
            <FeatureIcon name="clipboard" size={44} />
            <h2 id="bradford-pricing-title" className="mt-3 text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
              {bradfordPricing.heading}
            </h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed">
              {bradfordPricing.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 font-heading font-bold text-ink">{bradfordPricing.listTitle}</p>
            <div className="mt-3">
              <CheckList items={bradfordPricing.factors} />
            </div>
          </div>
        </Container>
      </section>

      {/* 8. FAQs (answers stay in the markup when collapsed; schema matches) */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Bradford Web Design FAQs" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={bradfordFaqs} />
          </div>
        </Container>
      </section>

      {/* 9. Related services */}
      <section aria-labelledby="bradford-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="bradford-related-title" title={bradfordRelated.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bradfordRelated.items.map((r) => (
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

      {/* 10. Final CTA */}
      <CtaBand
        title="Need a Website for Your Bradford Business?"
        text="Send your business name, services and the areas you cover. We will reply with a simple plan and a written quote."
      />
    </>
  );
}
