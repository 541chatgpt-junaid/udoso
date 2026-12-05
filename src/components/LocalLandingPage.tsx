import Link from "next/link";
import { DemoWebsites } from "@/components/DemoWebsites";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import { phoneE164, siteConfig } from "@/config/site";
import { localPages } from "@/content/localPages";
import type { LocalPage } from "@/content/localPages/types";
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

export function localPageMetadata(page: LocalPage) {
  return pageMetadata({ ...page.meta, path: page.path });
}

/** Schema: a local business node only where udoso really is (Bradford); a Service everywhere. */
function pageSchema(page: LocalPage, crumbs: { name: string; path: string }[]) {
  const nodes: Record<string, unknown>[] = [
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl(`${page.path}#webpage`),
      name: page.meta.title,
      description: page.meta.description,
      url: absoluteUrl(page.path),
      isPartOf: { "@id": websiteId() },
      about: { "@id": absoluteUrl(`${page.path}#service`) },
      inLanguage: "en-GB",
    },
  ];

  let providerId = orgId();
  if (page.basedHere) {
    const a = siteConfig.addressParts;
    providerId = absoluteUrl(`${page.path}#localbusiness`);
    const lb: Record<string, unknown> = {
      "@type": "ProfessionalService",
      "@id": providerId,
      name: `udoso Digital Marketing — ${page.name}`,
      url: absoluteUrl(page.path),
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
        { "@type": "City", name: page.place },
        { "@type": "AdministrativeArea", name: "West Yorkshire" },
      ],
    };
    if (phoneE164) lb.telephone = phoneE164;
    if (siteConfig.email) lb.email = siteConfig.email;
    nodes.push(lb);
  }

  nodes.push(
    {
      "@type": "Service",
      "@id": absoluteUrl(`${page.path}#service`),
      name: page.name,
      serviceType: page.serviceType,
      description: page.meta.description,
      url: absoluteUrl(page.path),
      provider: { "@id": providerId },
      areaServed:
        page.place === "United Kingdom"
          ? { "@type": "Country", name: "United Kingdom" }
          : page.place === "West Yorkshire"
            ? { "@type": "AdministrativeArea", name: "West Yorkshire" }
            : { "@type": "City", name: page.place },
    },
    breadcrumbSchema(crumbs),
    faqSchema(page.faqs),
  );
  return graph(...nodes);
}

export function LocalLandingPage({ page }: { page: LocalPage }) {
  const hubPath = "/web-design-west-yorkshire/";
  const crumbs = [
    { name: "Home", path: "/" },
    ...(page.path === hubPath ? [] : [page.parentCrumb ?? { name: "Areas We Cover", path: hubPath }]),
    { name: page.name, path: page.path },
  ];

  const others = localPages.filter((p) => p.path !== page.path);

  return (
    <>
      <JsonLd data={pageSchema(page, crumbs)} />

      {/* 1. Hero */}
      <section aria-labelledby="local-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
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
              <Eyebrow>{page.hero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="local-hero-title"
              className="mt-4 text-[2.4rem] font-extrabold leading-[1.08] text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem]"
            >
              {page.hero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {page.hero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href="/contact/" className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                Get a Quote
              </Link>
              <a href="#local-how-title" className="btn btn-outline-light">
                How It Works
              </a>
            </div>
          </div>

          <aside aria-label={page.hero.panelTitle} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6">
            <p className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-white/85">
              <Icon name="pin" width={18} height={18} />
              {page.hero.panelTitle}
            </p>
            <ul className="mt-4 space-y-3">
              {page.hero.panel.map((item) => (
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

      {/* 2. Intro + who it is for */}
      <section aria-labelledby="local-intro-title" className="bg-white">
        <Container className="grid items-start gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="local-intro-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {page.intro.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {page.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <section aria-labelledby="local-who-title" className="card p-6 sm:p-8">
            <FeatureIcon name="target" size={40} />
            <h2 id="local-who-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
              {page.who.heading}
            </h2>
            <div className="mt-4 space-y-3 leading-relaxed">
              {page.who.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-5">
              <CheckList items={page.who.list} />
            </div>
          </section>
        </Container>
      </section>

      {/* 3. What is included */}
      <section aria-labelledby="local-includes-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="local-includes-title" title={page.includes.heading} center>
            <p>{page.includes.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {page.includes.items.map((it) => (
              <article key={it.title} className="card p-6">
                <FeatureIcon name={it.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{it.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Local angle + areas covered */}
      <section aria-labelledby="local-angle-title" className="bg-white">
        <Container className="grid items-start gap-5 py-14 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-7 sm:p-10">
            <FeatureIcon name="pin" size={44} />
            <h2 id="local-angle-title" className="mt-3 text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
              {page.local.heading}
            </h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed">
              {page.local.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {page.local.link && (
              <p className="mt-5">
                <Link href={page.local.link.href} className="link">
                  {page.local.link.label}
                  <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </p>
            )}
          </div>
          <section aria-labelledby="local-areas-title" className="card p-7 sm:p-8">
            <h2 id="local-areas-title" className="text-2xl font-extrabold leading-tight">
              {page.areas.heading}
            </h2>
            <p className="mt-3 leading-relaxed">{page.areas.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {page.areas.list.map((a) => (
                <li key={a} className="rounded-full border border-brand/15 bg-mist px-3 py-1.5 text-sm font-semibold text-ink">
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </Container>
      </section>

      {page.showDemos && <DemoWebsites />}

      {/* 5. How it works */}
      <section aria-labelledby="local-how-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="local-how-title" title={page.how.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {page.how.steps.map((step, i) => (
              <div key={step.title} className="card p-6">
                <h3 className="text-lg font-bold">
                  <span className="text-brand">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Pricing */}
      <section aria-labelledby="local-pricing-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <div className="card mx-auto max-w-4xl p-7 sm:p-10">
            <FeatureIcon name="clipboard" size={44} />
            <h2 id="local-pricing-title" className="mt-3 text-3xl font-extrabold leading-tight sm:text-[2.25rem]">
              {page.pricing.heading}
            </h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed">
              {page.pricing.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 font-heading font-bold text-ink">What affects your quote:</p>
            <div className="mt-3">
              <CheckList items={page.pricing.factors} />
            </div>
          </div>
        </Container>
      </section>

      {/* 7. FAQs */}
      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title={page.faqTitle} center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={page.faqs} />
          </div>
        </Container>
      </section>

      {/* 8. Related services */}
      <section aria-labelledby="local-related-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="local-related-title" title={page.related.heading} center />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.related.items.map((r) => (
              <article key={r.title} className="card flex flex-col p-6">
                <FeatureIcon name={r.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{r.text}</p>
                <p className="mt-auto pt-5">
                  <Link href={r.href} className="link">
                    {r.label}
                    <span aria-hidden="true">&nbsp;→</span>
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. Other local pages (internal links between areas) */}
      <nav aria-labelledby="local-other-title" className="bg-white">
        <Container className="pb-4">
          <h2 id="local-other-title" className="text-center font-heading text-lg font-bold text-ink">
            Other areas and services
          </h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {others.map((o) => (
              <li key={o.path}>
                <Link
                  href={o.path}
                  className="inline-block rounded-full border border-brand/20 px-4 py-2 text-sm font-semibold text-brand hover:bg-mist"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <CtaBand title={page.cta.title} text={page.cta.text} />
    </>
  );
}
