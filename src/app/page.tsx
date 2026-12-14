import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { DemoWebsites } from "@/components/DemoWebsites";
import { JsonLd } from "@/components/JsonLd";
import { MarketingDashboard } from "@/components/MarketingDashboard";
import { CheckList, Container, CtaBand, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import { formatOfferEndDate, offerHref } from "@/config/site";
import { homeFaqs, localPageLinks, ukCities } from "@/content/home";
import { services } from "@/content/services";
import { absoluteUrl, faqSchema, graph, orgId, organizationSchema, pageMetadata, websiteId } from "@/lib/seo";

const META_TITLE = "Digital Marketing Agency UK | udoso Digital Marketing";
const META_DESCRIPTION =
  "udoso Digital Marketing helps UK businesses grow with web development, mobile apps, SEO, Google Ads and Meta Ads. Get 20% off all services this Christmas.";

export const metadata = pageMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: "/",
  ogTitle: "udoso Digital Marketing — Websites, Apps & Ads That Grow UK Businesses",
  ogDescription:
    "Web development, mobile apps, SEO, Google Ads and Meta Ads for businesses across the UK. Christmas offer: 20% off all services.",
});

const choose = [
  { goal: "You need a new website or a better website", slug: "web-development" },
  { goal: "Your customers need booking, ordering or accounts on mobile", slug: "mobile-app-development" },
  { goal: "You want more organic traffic from Google over time", slug: "seo" },
  { goal: "You want leads now from people searching on Google", slug: "google-ads" },
  { goal: "You want to reach new customers on Facebook and Instagram", slug: "meta-ads" },
];

const reasons: { icon: IconKey; title: string; text: string }[] = [
  {
    icon: "layers",
    title: "Everything works together",
    text: "Your website, SEO and ads should support each other. We plan them together, so your ads send people to strong pages and your pages turn clicks into enquiries.",
  },
  {
    icon: "chat",
    title: "Simple words, readable reports",
    text: "We explain our work in simple English, without jargon. You receive easy-to-read reports that show what was done, what it cost, and what changed.",
  },
  {
    icon: "clipboard",
    title: "An agreed plan from day one",
    text: "You know the price, the timeline and the next step before work starts. We confirm the plan in writing, so there are no surprises later.",
  },
  {
    icon: "pin",
    title: "Built for UK customers",
    text: "We target UK searches, UK locations and UK buying habits. Your content, ads and pages speak to the customers you actually want to reach.",
  },
];

const steps = [
  {
    title: "Tell us your goal",
    text: "Send us a short message about your business and what you want to achieve. We reply with simple questions and the next step.",
  },
  {
    title: "Get a plan and price",
    text: "We check your website, market and competitors. You receive a simple plan with the service, timeline and final price in writing.",
  },
  {
    title: "We build and launch",
    text: "We design, build and test your website, app or campaign. You review the work before anything goes live.",
  },
  {
    title: "We measure and improve",
    text: "We track calls, leads and sales after launch. Then we improve the pages and ads that bring the best results.",
  },
];

const glance: { icon: IconKey; term: string; detail: string }[] = [
  { icon: "layers", term: "Services", detail: "Web development, mobile apps, SEO, Google Ads and Meta Ads." },
  { icon: "pin", term: "Where", detail: "Businesses across the UK, with meetings and reports handled online." },
  { icon: "clipboard", term: "How", detail: "A written plan and quote before any work starts." },
  { icon: "chart", term: "Reporting", detail: "We track calls, leads and sales, then improve what works." },
];

export default function HomePage() {
  const offerEnd = formatOfferEndDate();
  const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "WebPage",
      "@id": absoluteUrl("/#webpage"),
      name: META_TITLE,
      url: absoluteUrl("/"),
      description: META_DESCRIPTION,
      isPartOf: { "@id": websiteId() },
      about: { "@id": orgId() },
      inLanguage: "en-GB",
    },
    { ...faqSchema(homeFaqs), "@id": absoluteUrl("/#faq") },
  );

  return (
    <>
      <JsonLd data={schema} />

      {/* 1. Hero */}
      <section aria-labelledby="hero-title" className="bg-dark-gradient relative overflow-hidden text-white/80">
        <HeroGlow sparks={false} />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:py-24">
          <div>
            <Eyebrow>Digital Marketing Agency UK</Eyebrow>
            <h1
              id="hero-title"
              className="mt-6 text-[2.5rem] font-extrabold leading-[1.06] text-white sm:text-[3.25rem] xl:text-[3.75rem]"
            >
              Websites, Apps &amp; Ads That Grow UK Businesses
            </h1>
            <div className="mt-6 max-w-2xl space-y-3 text-lg leading-relaxed">
              <p>
                udoso Digital Marketing is a UK digital marketing agency for web development, mobile app development, SEO, Google Ads and Meta
                Ads. We help UK businesses get more calls, more leads and more sales online.
              </p>
              <p>
                Our work is simple and clear. You get a fast website or app, strong Google visibility, and ads that bring the
                right people to your business.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href={offerHref} className="btn btn-primary btn-lg">
                <Icon name="gift" width={24} height={24} />
                Claim 20% Off
              </Link>
              <Link href="/services/" className="btn btn-outline-light btn-lg">
                <Icon name="arrow" width={22} height={22} />
                View Services
              </Link>
            </div>
            <ul className="mt-8 flex flex-col gap-2 font-heading text-[15px] font-semibold text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              {["Serving businesses across the UK", "Web, apps, SEO and ads in one place", "Simple process, regular reporting"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Icon name="check" width={18} height={18} strokeWidth={2.6} className="shrink-0 text-violet" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
          <MarketingDashboard className="w-full lg:max-w-[560px] lg:justify-self-end" />
        </Container>
      </section>

      {/* 2. Christmas offer */}
      <section id="offer" aria-labelledby="offer-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="card grid overflow-hidden p-0 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="p-7 sm:p-10 lg:p-12">
              <Eyebrow tone="light">{offerEnd ? `Ends ${offerEnd}` : "Limited-time offer"}</Eyebrow>
              <h2 id="offer-title" className="mt-5 text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
                Christmas Offer — 20% Off Service Fees
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                <p>
                  This Christmas, get 20% off web development, mobile app development, SEO, Google Ads and Meta Ads. The offer
                  applies to our service fees for new projects{" "}
                  {offerEnd ? <>booked before {offerEnd}.</> : <>booked while this limited-time offer runs.</>}
                </p>
                <p>
                  Tell us what your business needs. We will check your goals, confirm the right service, and apply the 20%
                  discount to your quote.
                </p>
              </div>
              <Link href={offerHref} className="btn btn-primary mt-8">
                <Icon name="gift" width={24} height={24} />
                Claim 20% Off
              </Link>
            </div>
            {/* Sized to its content (no stretch, no min-height): ends right after the last term. */}
            <div className="bg-dark-gradient relative self-center overflow-hidden p-7 text-white/85 sm:p-8 lg:my-10 lg:mr-10 lg:rounded-2xl">
              <HeroGlow sparks={false} />
              <div className="relative">
                <h3 className="text-xl font-bold text-white">Offer terms</h3>
                <div className="mt-5">
                  <CheckList
                    light
                    items={[
                      "20% off applies to udoso Digital Marketing service fees only.",
                      "Google and Meta ad spend is separate and is not discounted.",
                      "Final price is confirmed in writing before work starts.",
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. What is udoso */}
      <section aria-labelledby="what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 id="what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              What Is udoso Digital Marketing?
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>
                <strong className="font-semibold text-ink">
                  udoso Digital Marketing is a digital marketing agency that helps businesses across the UK grow online.
                </strong>{" "}
                We build websites and mobile apps, improve Google rankings with SEO, and run Google Ads and Meta Ads to bring in
                new customers.
              </p>
              <p>
                We keep everything in one place. Your website, your Google presence and your ads all work together, so more
                people find you and more people contact you.
              </p>
              <p>
                We use simple words and easy-to-read reports. You always know what we are doing, what it costs, and what result
                it brings.
              </p>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="text-xl font-bold">udoso Digital Marketing at a glance</h3>
            <dl className="mt-5 space-y-4">
              {glance.map((g) => (
                <div key={g.term} className="flex gap-3.5">
                  <Icon name={g.icon} gradient width={26} height={26} className="mt-0.5 shrink-0" />
                  <div>
                    <dt className="font-heading font-bold text-ink">{g.term}</dt>
                    <dd className="mt-0.5 leading-relaxed">{g.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 4. Services: short cards, 3 + 2 grid, equal heights, one link per card */}
      <section id="services" aria-labelledby="services-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="services-title" title="Our Services" center>
            <p>
              Choose one service or combine services for stronger growth. Every service is built around one goal: more
              customers for your business.
            </p>
          </SectionIntro>
          <div className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <article
                key={s.slug}
                className={`card flex flex-col p-6 sm:p-7 lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
              >
                <FeatureIcon name={s.icon} size={44} />
                <h3 className="mt-4 text-xl font-bold">{s.card.title}</h3>
                <p className="mt-2 leading-relaxed">{s.card.text}</p>
                <div className="mt-4 text-[15px]">
                  <CheckList items={s.card.points} />
                </div>
                <p className="mt-auto pt-6">
                  <Link href={s.path} className="link inline-flex items-center gap-1.5">
                    {s.card.cta}
                    <Icon name="arrow" width={18} height={18} />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Which service */}
      <section aria-labelledby="which-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="which-title" title="Which Service Is Right for Your Business?" center />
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
                {choose.map((row) => {
                  const s = serviceBySlug[row.slug];
                  return (
                    <tr key={row.slug}>
                      <td className="px-4 py-4 align-top sm:px-6">{row.goal}</td>
                      <td className="px-4 py-4 align-top sm:px-6">
                        <Link href={s.path} className="link">
                          {s.name}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-relaxed">
            Not sure where to start? Tell us your goal and your budget. We will recommend the simplest service that fits your
            business. <Link href="/contact/" className="link">Ask for a recommendation</Link>.
          </p>
        </Container>
      </section>

      {/* 6. Why udoso */}
      <section aria-labelledby="why-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="why-title" title="Why UK Businesses Choose udoso Digital Marketing" center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title} className="card p-6">
                <FeatureIcon name={r.icon} size={44} />
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. How we work */}
      <section aria-labelledby="process-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="process-title" title="How We Work" center />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="card p-6">
                {/* Decorative number: the ordered list already conveys the step order. */}
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand font-heading text-xl font-extrabold text-white shadow-soft"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 8. Areas */}
      <section aria-labelledby="areas-title" className="bg-mist">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <SectionIntro id="areas-title" title="Digital Marketing Services Across the UK">
            <p>We work with businesses across the UK, and all meetings and reports are handled online.</p>
            <p>
              For local SEO, we optimise your service pages, Google Business Profile and location content. This helps nearby
              customers find your business when they search on Google and Google Maps.{" "}
              <span className="whitespace-nowrap">
                <Link href="/services/seo/" className="link">
                  Explore SEO
                </Link>
                .
              </span>
            </p>
          </SectionIntro>
          {/* Phase two: city location pages, only with unique, useful local content for each city. */}
          <div className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Icon name="pin" gradient width={26} height={26} /> Serving businesses online across the UK
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {ukCities.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-1.5 rounded-full border border-brand/15 bg-mist px-4 py-2 text-[15px] font-medium text-ink"
                >
                  <Icon name="pin" gradient width={16} height={16} />
                  {c}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 flex items-center gap-2 text-xl font-bold">
              <Icon name="search" gradient width={26} height={26} /> Local SEO and web design pages
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {localPageLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="flex items-center gap-1.5 rounded-full border border-brand/15 bg-mist px-4 py-2 text-[15px] font-medium text-ink underline-offset-4 hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 9. Demo websites (renders only when real demos exist in src/content/demos.ts) */}
      <DemoWebsites />

      {/* 10. About */}
      <section aria-labelledby="about-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="card mx-auto max-w-4xl p-7 text-center sm:p-10">
            <h2 id="about-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              About udoso Digital Marketing
            </h2>
            <div className="mx-auto mt-4 max-w-3xl space-y-3 text-lg leading-relaxed">
              <p>
                udoso Digital Marketing helps UK businesses grow with websites, mobile apps, SEO, Google Ads and Meta Ads. We focus on simple
                design, honest advice and marketing that brings real enquiries.
              </p>
              <p>
                We build websites and apps, improve search visibility and manage ad campaigns, so one team looks after your
                whole online presence. Every project starts with a short check of your goals and a written plan and quote
                before any work begins. We work with businesses across the UK, and all meetings and reports are handled
                online.
              </p>
            </div>
            {/* TODO: add founder name, role and real experience, a real photo, real qualifications
                and links to real profiles. Do not publish founder details until they are complete. */}
            <Link href="/about/" className="btn btn-outline mt-7">
              More about udoso Digital Marketing
              <Icon name="arrow" width={22} height={22} />
            </Link>
          </div>
        </Container>
      </section>

      {/* 11. Pricing */}
      <section aria-labelledby="pricing-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            <SectionIntro id="pricing-title" title="Clear Quotes With No Hidden Costs">
              <p>
                Every project is different, so we price each job after a short check of your needs. You receive the full price
                in writing before work starts, with the Christmas 20% discount applied to our service fee.
              </p>
              <p>
                For Google Ads and Meta Ads, our management fee is separate from your ad spend. Your ad spend goes directly to
                Google or Meta, and we help you choose a budget that fits your goals.
              </p>
            </SectionIntro>
            <div className="card p-6 sm:p-7">
              <h3 className="text-xl font-bold">Get your quote in writing</h3>
              <div className="mt-4">
                <CheckList
                  items={["Short check of your needs", "Full price in writing before work starts", "20% Christmas discount on our service fee"]}
                />
              </div>
              <Link href="/contact/" className="btn btn-primary mt-6 w-full">
                <Icon name="arrow" width={22} height={22} />
                Get a Quote
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 12. FAQ */}
      <section aria-labelledby="faq-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          {/* Centred: heading and intro on top, questions in a centred column below (no empty side column). */}
          <SectionIntro id="faq-title" title="Frequently Asked Questions" center>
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
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={homeFaqs} />
          </div>
        </Container>
      </section>

      {/* 13. Final CTA (with compact Christmas offer panel) */}
      <CtaBand panelButton={false} />
    </>
  );
}
