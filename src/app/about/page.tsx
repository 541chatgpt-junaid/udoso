import { siteConfig } from "@/config/site";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CallWhatsAppLine, Container, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import {
  aboutFaqs,
  aboutFinalCta,
  aboutHero,
  aboutLeadership,
  aboutMeta,
  aboutOffer,
  afterContact,
  honesty,
  process,
  whatIs,
  whatWeDo,
  where,
} from "@/content/aboutPage";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  graph,
  leadershipSchema,
  orgId,
  organizationSchema,
  pageMetadata,
  websiteId,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: "/about/",
  ogTitle: aboutMeta.ogTitle,
  ogDescription: aboutMeta.ogDescription,
});

/*
 * Visuals: the planned assets (about-udoso-services-panel.webp, udoso-process-steps.webp,
 * udoso-honest-reporting.webp) do not exist in the repository, so they are built as coded,
 * non-person brand panels that use the plan's alt text. No stock photos, numbers or results.
 */

/** Process visual: four-step chain, goal → reporting. */
function ProcessVisual() {
  return (
    <div
      role="img"
      aria-label={process.visualAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <ol aria-hidden="true" className="relative grid grid-cols-2 gap-3 sm:gap-4">
        {process.steps.map((s, i) => (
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

/** Honesty visual: simple reporting checklist without fake results. */
function HonestyVisual() {
  return (
    <div
      role="img"
      aria-label={honesty.visualAlt}
      className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 shadow-lift sm:p-8"
    >
      <HeroGlow sparks={false} />
      <div aria-hidden="true" className="relative">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
            <Icon name="clipboard" width={24} height={24} />
          </span>
          <span className="font-heading text-lg font-bold text-white">Simple reporting</span>
        </div>
        <ul className="mt-5 space-y-3">
          {honesty.checklist.map((item) => (
            <li key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[15px] text-white/90">
              <Icon name="check" width={18} height={18} strokeWidth={2.6} className="shrink-0 text-violet" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ];

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "AboutPage",
      "@id": absoluteUrl("/about/#webpage"),
      name: aboutMeta.title,
      description: aboutMeta.description,
      url: absoluteUrl("/about/"),
      isPartOf: { "@id": websiteId() },
      about: { "@id": orgId() },
      inLanguage: "en-GB",
    },
    ...leadershipSchema(),
    breadcrumbSchema(crumbs),
    faqSchema(aboutFaqs),
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero: H1, intro, CTAs (left) and at-a-glance panel (right) */}
      <section aria-labelledby="about-hero-title" className="bg-dark-gradient relative overflow-hidden text-white/85">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-8 py-8 sm:gap-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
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
                    About
                  </span>
                </li>
              </ol>
            </nav>
            <div className="mt-4 sm:mt-6">
              <Eyebrow>{aboutHero.eyebrow}</Eyebrow>
            </div>
            <h1
              id="about-hero-title"
              className="mt-4 text-[1.9rem] font-extrabold leading-[1.1] text-white sm:mt-5 sm:text-5xl lg:text-[3.25rem]"
            >
              {aboutHero.h1}
            </h1>
            <div className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed sm:mt-5 sm:text-lg">
              {aboutHero.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <Link href={aboutHero.primary.href} className="btn btn-primary">
                <Icon name="arrow" width={22} height={22} />
                {aboutHero.primary.label}
              </Link>
              <Link href={aboutHero.secondary.href} className="btn btn-outline-light">
                {aboutHero.secondary.label}
              </Link>
            </div>
          </div>

          <aside
            aria-label={aboutHero.glance.alt}
            className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur sm:p-6"
          >
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-white/85">At a glance</p>
            <dl className="mt-4 divide-y divide-white/10">
              {aboutHero.glance.items.map((g) => (
                <div key={g.term} className="flex items-start gap-4 py-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                    <Icon name={g.icon} width={22} height={22} />
                  </span>
                  <div>
                    <dt className="font-heading font-bold text-white">{g.term}</dt>
                    <dd className="mt-0.5 text-white/85">{g.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>

      {/* 2. What is udoso (balanced with the process mini-panel) */}
      <section aria-labelledby="what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 id="what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {whatIs.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {whatIs.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ProcessVisual />
        </Container>
      </section>

      {/* 2b. Leadership (real names and roles only) */}
      <section aria-labelledby="leadership-title" className="bg-white">
        <Container className="pb-14 sm:pb-16">
          <SectionIntro id="leadership-title" title={aboutLeadership.heading} center>
            <p>{aboutLeadership.intro}</p>
          </SectionIntro>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {siteConfig.leadership.map((person) => (
              <article key={person.id} id={person.id} className="card scroll-mt-28 p-6 sm:p-8">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand font-heading text-xl font-bold text-white">
                  {person.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <h3 className="mt-4 text-xl font-bold">{person.name}</h3>
                <p className="font-heading font-semibold text-brand">
                  {person.role}, {siteConfig.name}
                </p>
                <p className="mt-3 leading-relaxed">{aboutLeadership.people[person.id]}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. What we do: small service cards with one arrow link each */}
      <section aria-labelledby="do-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="do-title" title={whatWeDo.heading} center>
            <p>{whatWeDo.intro}</p>
          </SectionIntro>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {whatWeDo.services.map((s, i) => (
              <article
                key={s.title}
                className={`card flex flex-col p-6 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
              >
                <FeatureIcon name={s.icon} size={40} />
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.text}</p>
                <p className="mt-auto pt-5">
                  <Link href={s.link.href} className="link inline-flex items-center gap-1.5">
                    {s.link.label}
                    <Icon name="arrow" width={18} height={18} />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. How working with udoso works (+ mid-page Get a Quote) */}
      <section aria-labelledby="process-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="process-title" title={process.heading} center />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step) => (
              <div key={step.title} className="card p-6">
                <h3 className="text-lg font-bold">
                  <span className="text-brand">{step.number}</span> {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href={process.button.href} className="btn btn-primary">
              <Icon name="arrow" width={22} height={22} />
              {process.button.label}
            </Link>
          </p>
        </Container>
      </section>

      {/* 5. How we keep work honest (+ body link to /work/) */}
      <section aria-labelledby="honesty-title" className="bg-mist">
        <Container className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h2 id="honesty-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              {honesty.heading}
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              {honesty.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6">
              <Link href={honesty.link.href} className="link inline-flex items-center gap-1.5 text-lg">
                {honesty.link.label}
                <Icon name="arrow" width={20} height={20} />
              </Link>
            </p>
          </div>
          <HonestyVisual />
        </Container>
      </section>

      {/* 6 + 7. Where udoso works, and what happens after contact (side by side on desktop) */}
      <div className="bg-white">
        <Container className="grid gap-5 py-14 sm:py-16 lg:grid-cols-2">
          {[
            { id: "where-title", icon: "pin" as const, ...where },
            { id: "after-title", icon: "chat" as const, ...afterContact },
          ].map((block) => (
            <section key={block.id} aria-labelledby={block.id} className="card p-6 sm:p-8">
              <FeatureIcon name={block.icon} size={40} />
              <h2 id={block.id} className="mt-3 text-2xl font-extrabold leading-tight sm:text-[1.75rem]">
                {block.heading}
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed">
                {block.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </Container>
      </div>

      {/* 8. Christmas offer (no urgency wording: no confirmed end date) */}
      <section aria-labelledby="offer-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.6fr_auto]">
              <div>
                <h2 id="offer-title" className="text-3xl font-extrabold leading-tight text-white sm:text-[2.25rem]">
                  {aboutOffer.heading}
                </h2>
                <div className="mt-4 max-w-3xl space-y-3 text-lg leading-relaxed">
                  {aboutOffer.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <Link href={aboutOffer.button.href} className="btn btn-primary btn-lg">
                <Icon name="gift" width={24} height={24} />
                {aboutOffer.button.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FAQs (FAQPage schema uses exactly these) */}
      <section aria-labelledby="faq-title" className="bg-white">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Frequently Asked Questions" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={aboutFaqs} />
          </div>
        </Container>
      </section>

      {/* 10. Final CTA: one primary + one secondary button; offer aside shows terms only */}
      <section aria-labelledby="final-cta-title" className="bg-white">
        <Container className="pb-16 sm:pb-20">
          <div className="bg-dark-gradient relative overflow-hidden rounded-2xl p-7 text-white/85 shadow-lift sm:p-10 lg:p-12">
            <HeroGlow sparks={false} />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
              <div>
                <h2 id="final-cta-title" className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  {aboutFinalCta.heading}
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed">{aboutFinalCta.text}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={aboutFinalCta.primary.href} className="btn btn-primary">
                    <Icon name="arrow" width={22} height={22} />
                    {aboutFinalCta.primary.label}
                  </Link>
                  <Link href={aboutFinalCta.secondary.href} className="btn btn-outline-light">
                    {aboutFinalCta.secondary.label}
                  </Link>
                </div>
                <CallWhatsAppLine className="mt-5" />
              </div>
              <aside aria-labelledby="final-offer-title" className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <Icon name="gift" width={32} height={32} className="text-white" />
                <h3 id="final-offer-title" className="mt-3 text-2xl font-extrabold text-white">
                  {aboutFinalCta.aside.title}
                </h3>
                <p className="mt-2 leading-relaxed">{aboutFinalCta.aside.text}</p>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
