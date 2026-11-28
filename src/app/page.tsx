import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, Eyebrow, FeatureIcon, HeroGlow, SectionIntro } from "@/components/Sections";
import { formatOfferEndDate } from "@/config/site";
import { caseStudies, homeFaqs, ukCities } from "@/content/home";
import { services } from "@/content/services";
import { absoluteUrl, faqSchema, graph, orgId, organizationSchema, pageMetadata, websiteId } from "@/lib/seo";

const META_TITLE = "Digital Marketing Agency UK | Web, SEO & Ads | udoso";
const META_DESCRIPTION =
  "udoso helps UK businesses grow with web development, mobile apps, SEO, Google Ads and Meta Ads. Get 20% off all services this Christmas.";

export const metadata = pageMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: "/",
  ogTitle: "udoso — Websites, Apps & Ads That Grow UK Businesses",
  ogDescription:
    "Web development, mobile apps, SEO, Google Ads and Meta Ads for businesses across the UK. Christmas offer: 20% off all services.",
});

const choose = [
  { goal: "You need a new website or a better website", slug: "web-development" },
  { goal: "Your customers need booking, ordering or accounts on mobile", slug: "mobile-app-development" },
  { goal: "You want more free traffic from Google over time", slug: "seo" },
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
    title: "Simple words, clear reports",
    text: "We explain our work in simple English, without jargon. You receive clear reports that show what was done, what it cost, and what changed.",
  },
  {
    icon: "clipboard",
    title: "Clear process from day one",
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
    text: "Send us a short message about your business and what you want to achieve. We reply with simple questions and a clear next step.",
  },
  {
    title: "Get a clear plan and price",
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

export default function HomePage() {
  const offerEnd = formatOfferEndDate();
  const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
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

      {/* Hero — dark gradient with soft purple glow (reference Theme 1) */}
      <section aria-labelledby="hero-title" className="bg-dark-gradient relative overflow-hidden text-white/80">
        <HeroGlow />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="max-w-5xl">
            <Eyebrow>UK Digital Marketing Experts</Eyebrow>
            <h1
              id="hero-title"
              className="mt-6 max-w-[62rem] text-[2.6rem] font-extrabold leading-[1.06] text-white sm:text-6xl lg:text-[4.1rem]"
            >
              Websites, Apps &amp; Ads That Grow UK Businesses
            </h1>
            <div className="mt-6 max-w-2xl space-y-3 text-lg leading-relaxed sm:text-xl">
              <p>
                udoso is a UK digital marketing agency for web development, mobile app development, SEO, Google Ads and Meta
                Ads. We help UK businesses get more calls, more leads and more sales online.
              </p>
              <p>
                Our work is simple and clear. You get a fast website or app, strong Google visibility, and ads that bring the
                right people to your business.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact/" className="btn btn-primary btn-lg sm:min-w-[16rem]">
                <Icon name="gift" width={24} height={24} />
                Claim 20% Off
              </Link>
              <Link href="#services" className="btn btn-outline-light btn-lg sm:min-w-[15rem]">
                <Icon name="arrow" width={22} height={22} />
                View Services
              </Link>
            </div>
            <ul className="mt-8 flex flex-col gap-2 font-heading text-[15px] font-semibold text-white/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              {["Serving businesses across the UK", "Web, apps, SEO and ads in one place", "Clear process, clear reporting"].map(
                (t, i) => (
                  <li key={t} className="flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" className="hidden text-white/50 sm:inline">
                        •
                      </span>
                    )}
                    <Icon name="check" width={18} height={18} strokeWidth={2.6} className="shrink-0 text-violet" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
        </Container>
      </section>

      {/* Services — white, centred heading, five cards in one row on desktop */}
      <section id="services" aria-labelledby="services-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="services-title" title="Our Services" center>
            <p>
              Choose one service or combine services for faster growth. Every service is built around one goal: more customers
              for your business.
            </p>
          </SectionIntro>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((s) => (
              <article key={s.slug} className="card flex flex-col p-5 text-center transition-shadow hover:shadow-lift xl:p-6">
                <div className="mx-auto">
                  <FeatureIcon name={s.icon} />
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug">
                  <Link href={s.path} className="hover:text-brand">
                    {s.heading}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed">{s.summary}</p>
                <div className="mt-5 border-t border-brand/10 pt-4 text-left text-[14.5px]">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink/65">Includes</p>
                  <div className="mt-3">
                    <CheckList items={s.includes} />
                  </div>
                </div>
                <p className="mt-auto pt-6 text-[15px] [text-wrap:balance]">
                  <Link href={s.path} className="link">
                    {s.cta}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Christmas offer */}
      <section id="offer" aria-labelledby="offer-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="card grid overflow-hidden p-0 lg:grid-cols-[1.35fr_1fr]">
            <div className="p-8 sm:p-12">
              <Eyebrow>{offerEnd ? `Ends ${offerEnd}` : "Limited time offer"}</Eyebrow>
              <h2 id="offer-title" className="mt-5 text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
                Christmas Offer: 20% Off All Services
              </h2>
              <div className="mt-4 space-y-3 text-lg leading-relaxed">
                <p>
                  This Christmas, get 20% off web development, mobile app development, SEO, Google Ads and Meta Ads. The offer
                  applies to our service fees for new projects{" "}
                  {offerEnd ? <>booked before {offerEnd}.</> : <>booked while this limited time offer runs.</>}
                </p>
                <p>
                  Tell us what your business needs. We will check your goals, confirm the right service, and apply the 20%
                  discount to your quote.
                </p>
              </div>
              <Link href="/contact/" className="btn btn-primary mt-8">
                <Icon name="gift" width={24} height={24} />
                Claim 20% Off
              </Link>
            </div>
            <div className="bg-dark-gradient relative overflow-hidden p-8 text-white/85 sm:p-12">
              <HeroGlow sparks={false} />
              <div className="relative">
                <h3 className="text-xl font-bold text-white">Offer terms</h3>
                <div className="mt-5">
                  <CheckList
                    light
                    items={[
                      "20% off applies to udoso service fees only.",
                      "Google and Meta ad spend is paid to the ad platforms and is not discounted.",
                      "Final price depends on project scope and is confirmed in writing before work starts.",
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* What is udoso */}
      <section aria-labelledby="what-title" className="bg-white">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="what-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              What Is udoso?
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>
                <strong className="font-semibold text-ink">
                  udoso is a digital marketing agency that helps businesses across the UK grow online.
                </strong>{" "}
                We build websites and mobile apps, improve Google rankings with SEO, and run Google Ads and Meta Ads to bring in
                new customers.
              </p>
              <p>
                We keep everything in one place. Your website, your Google presence and your ads all work together, so more
                people find you and more people contact you.
              </p>
              <p>We use simple words and clear reports. You always know what we are doing, what it costs, and what result it brings.</p>
            </div>
          </div>
          <Image
            src="/images/udoso-digital-marketing-agency-uk-hero.webp"
            alt="udoso digital marketing dashboard for UK businesses"
            width={1600}
            height={1000}
            loading="lazy"
            sizes="(min-width: 1024px) 600px, 100vw"
            className="card h-auto w-full p-0"
          />
        </Container>
      </section>

      {/* Which service */}
      <section aria-labelledby="which-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="which-title" title="Which Service Is Right for Your Business?" center />
          <div className="card mx-auto mt-10 max-w-4xl overflow-hidden">
            <table className="w-full text-left">
              <caption className="sr-only">Match your business goal to the best starting service</caption>
              <thead className="bg-brand-gradient text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-heading text-[1.1875rem] font-bold sm:px-6">
                    Your goal
                  </th>
                  <th scope="col" className="px-5 py-4 font-heading text-[1.1875rem] font-bold sm:px-6">
                    Best starting service
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand/10">
                {choose.map((row) => {
                  const s = serviceBySlug[row.slug];
                  return (
                    <tr key={row.slug}>
                      <td className="px-5 py-4 align-top sm:px-6">{row.goal}</td>
                      <td className="px-5 py-4 align-top sm:px-6">
                        <Link href={s.path} className="link whitespace-nowrap">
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

      {/* Why udoso */}
      <section aria-labelledby="why-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="why-title" title="Why UK Businesses Choose udoso" center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title} className="card p-6 text-center">
                <div className="mx-auto w-fit">
                  <FeatureIcon name={r.icon} size={48} />
                </div>
                <h3 className="mt-4 text-lg font-bold">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="process-title" title="How We Work" center />
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="card p-6">
                <span
                  aria-hidden="true"
                  className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-full font-heading text-xl font-extrabold text-white shadow-soft"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-title" className="bg-white">
        <Container className="grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <SectionIntro id="areas-title" title="Digital Marketing Services Across the UK">
            <p>
              We work with businesses across the UK, including London, Manchester, Birmingham, Leeds, Glasgow, Edinburgh,
              Bristol, Liverpool, Sheffield, Cardiff, Belfast and Newcastle. All meetings and reports are handled online, so
              distance is never a problem.
            </p>
            <p>
              For local SEO, we optimise your service pages, Google Business Profile and location content. This helps nearby
              customers find your business when they search on Google and Google Maps.{" "}
              <Link href="/services/seo/" className="link">
                Learn about our SEO services UK
              </Link>
              .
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
          </div>
        </Container>
      </section>

      {/* Proof (E-E-A-T) */}
      <section aria-labelledby="work-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="work-title" title="Real Work and Clear Results" center>
            <p>
              Good marketing should be easy to check. We show real work, real numbers and real client feedback, so you can see
              exactly what we delivered.
            </p>
          </SectionIntro>
          {caseStudies.length > 0 ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {caseStudies.map((c) => (
                <article key={c.client} className="card p-6 sm:p-8">
                  <h3 className="text-xl font-bold">{c.client}</h3>
                  <dl className="mt-4 space-y-3">
                    <div><dt className="font-semibold text-ink">Problem</dt><dd>{c.problem}</dd></div>
                    <div><dt className="font-semibold text-ink">Work done</dt><dd>{c.work}</dd></div>
                    <div><dt className="font-semibold text-ink">Result</dt><dd>{c.result}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          ) : (
            // TODO: add real, approved case studies in src/content/home.ts (client, problem, work done, result with date range).
            <div className="mt-10">
              <h3 className="text-center text-xl font-bold">What every udoso case study shows</h3>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Client", "The real business name and city."],
                  ["Problem", "The problem before our work."],
                  ["Work done", "The website, SEO or ads work we completed."],
                  ["Result", "A real, measurable result with a date range."],
                ].map(([t, d]) => (
                  <div key={t} className="card p-6">
                    <dt className="font-heading text-lg font-bold text-ink">{t}</dt>
                    <dd className="mt-1.5 leading-relaxed">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <p className="mt-8 text-center">
            <Link href="/work/" className="link inline-flex items-center gap-1.5">
              See how we report our work
              <Icon name="arrow" width={18} height={18} />
            </Link>
          </p>
        </Container>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="card mx-auto max-w-4xl p-8 text-center sm:p-12">
            <h2 id="about-title" className="text-3xl font-extrabold leading-tight sm:text-[2.5rem]">
              About udoso
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              udoso helps UK businesses grow with websites, mobile apps, SEO, Google Ads and Meta Ads. We focus on simple
              design, honest advice and marketing that brings real enquiries.
            </p>
            {/* TODO: add founder name, role and real experience, a real photo, real qualifications
                and links to real profiles. Do not publish founder details until they are complete. */}
            <Link href="/about/" className="btn btn-outline mt-7">
              More about udoso
              <Icon name="arrow" width={22} height={22} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section aria-labelledby="pricing-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <SectionIntro id="pricing-title" title="Clear Pricing With No Hidden Costs">
              <p>
                Every project is different, so we price each job after a short check of your needs. You receive the full price
                in writing before work starts, with the Christmas 20% discount applied to our service fee.
              </p>
              <p>
                For Google Ads and Meta Ads, our management fee is separate from your ad spend. Your ad spend goes directly to
                Google or Meta, and we help you choose a budget that fits your goals.
              </p>
            </SectionIntro>
            <div className="card p-8">
              <h3 className="text-xl font-bold">Get your price in writing</h3>
              <div className="mt-5">
                <CheckList
                  items={["Short check of your needs", "Full price in writing before work starts", "20% Christmas discount on our service fee"]}
                />
              </div>
              <Link href="/contact/" className="btn btn-primary mt-7 w-full">
                <Icon name="arrow" width={22} height={22} />
                Get a Quote
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-white">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <SectionIntro id="faq-title" title="Frequently Asked Questions">
              <p>
                Can’t find your answer? <Link href="/contact/" className="link">Send us a message</Link>.
              </p>
            </SectionIntro>
            <FaqAccordion faqs={homeFaqs} />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
