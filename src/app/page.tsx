import Image from "next/image";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, Eyebrow, SectionIntro } from "@/components/Sections";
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

      {/* Hero */}
      <section aria-labelledby="hero-title" className="bg-dark-gradient relative overflow-hidden text-[#e9ddf8]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-[#a855f7] opacity-20 blur-3xl" />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <Eyebrow light>Digital Marketing Agency UK</Eyebrow>
            <h1 id="hero-title" className="mt-5 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
              Websites, Apps &amp; Ads That <span className="text-gradient">Grow UK Businesses</span>
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed">
              <p>
                udoso is a UK digital marketing agency for web development, mobile app development, SEO, Google Ads and Meta
                Ads. We help UK businesses get more calls, more leads and more sales online.
              </p>
              <p>
                Our work is simple and clear. You get a fast website or app, strong Google visibility, and ads that bring the
                right people to your business.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/" className="btn btn-primary">
                Claim 20% Off
              </Link>
              <Link href="#services" className="btn btn-outline-light">
                View Services
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 text-[15px] sm:grid-cols-3 sm:gap-4">
              {["Serving businesses across the UK", "Web, apps, SEO and ads in one place", "Clear process, clear reporting"].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Icon name="check" width={20} height={20} strokeWidth={2.4} className="mt-0.5 shrink-0 text-[#d8b4fe]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Image
              src="/images/udoso-digital-marketing-agency-uk-hero.webp"
              alt="udoso digital marketing dashboard for UK businesses"
              width={1600}
              height={1000}
              priority
              sizes="(min-width: 1024px) 600px, 100vw"
              className="h-auto w-full rounded-3xl shadow-2xl shadow-black/30 ring-1 ring-white/10"
            />
          </div>
        </Container>
      </section>

      {/* Christmas offer */}
      <section id="offer" aria-labelledby="offer-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="card grid gap-10 overflow-hidden p-0 lg:grid-cols-[1.3fr_1fr]">
            <div className="p-8 sm:p-12">
              <Eyebrow>
                <Icon name="gift" width={18} height={18} /> {offerEnd ? `Ends ${offerEnd}` : "Limited time offer"}
              </Eyebrow>
              <h2 id="offer-title" className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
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
                Claim 20% Off
              </Link>
            </div>
            <div className="bg-brand-gradient-text-safe p-8 text-white sm:p-12">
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
        </Container>
      </section>

      {/* What is udoso */}
      <section aria-labelledby="what-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <h2 id="what-title" className="text-3xl font-extrabold leading-tight sm:text-4xl">
            What Is udoso?
          </h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              <strong className="font-semibold text-ink">udoso is a digital marketing agency that helps businesses across the UK grow online.</strong>{" "}
              We build websites and mobile apps, improve Google rankings with SEO, and run Google Ads and Meta Ads to bring in
              new customers.
            </p>
            <p>
              We keep everything in one place. Your website, your Google presence and your ads all work together, so more
              people find you and more people contact you.
            </p>
            <p>We use simple words and clear reports. You always know what we are doing, what it costs, and what result it brings.</p>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="services-title" title="Our Digital Marketing Services in the UK">
            <p>
              Choose one service or combine services for faster growth. Every service is built around one goal: more customers
              for your business.
            </p>
          </SectionIntro>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.slug} className="card flex flex-col overflow-hidden">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  width={s.image.width}
                  height={s.image.height}
                  loading="lazy"
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                  className="h-auto w-full border-b border-line"
                />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8ff] text-brand">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-4 text-xl font-bold">
                    <Link href={s.path} className="hover:text-brand">
                      {s.heading}
                    </Link>
                  </h3>
                  <p className="mt-3 leading-relaxed">{s.summary}</p>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-muted">Includes</p>
                  <div className="mt-3 text-[15px]">
                    <CheckList items={s.includes} />
                  </div>
                  <Link href={s.path} className="link mt-6 inline-flex items-center gap-1.5 self-start pt-1">
                    {s.cta}
                    <Icon name="arrow" width={18} height={18} />
                  </Link>
                </div>
              </article>
            ))}
            <div className="card flex flex-col justify-center bg-dark-gradient p-7 text-[#e9ddf8] md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-bold text-white">Combine services for faster growth</h3>
              <p className="mt-3 leading-relaxed">
                Your website, SEO and ads work best together. Tell us your goal and we will plan the right mix.
              </p>
              <Link href="/contact/" className="btn btn-primary mt-6 self-start">
                Get a Quote
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Which service */}
      <section aria-labelledby="which-title">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="which-title" title="Which Service Is Right for Your Business?" />
          <div className="card mt-10 overflow-hidden">
            <table className="w-full text-left">
              <caption className="sr-only">Match your business goal to the best starting service</caption>
              <thead className="bg-mist text-ink">
                <tr>
                  <th scope="col" className="px-5 py-4 font-heading text-base font-bold sm:px-6">Your goal</th>
                  <th scope="col" className="px-5 py-4 font-heading text-base font-bold sm:px-6">Best starting service</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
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
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            Not sure where to start? Tell us your goal and your budget. We will recommend the simplest service that fits your
            business. <Link href="/contact/" className="link">Ask for a recommendation</Link>.
          </p>
        </Container>
      </section>

      {/* Why udoso */}
      <section aria-labelledby="why-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="why-title" title="Why UK Businesses Choose udoso" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="card p-6 sm:p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8ff] text-brand">
                  <Icon name={r.icon} />
                </span>
                <h3 className="mt-4 text-xl font-bold">{r.title}</h3>
                <p className="mt-3 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="process-title" title="How We Work" />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="card relative p-6">
                <span
                  aria-hidden="true"
                  className="bg-brand-gradient inline-flex h-11 w-11 items-center justify-center rounded-full font-heading text-lg font-extrabold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Areas */}
      <section aria-labelledby="areas-title" className="bg-mist">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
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
          </div>
          {/* Phase two: city location pages, only with unique, useful local content for each city. */}
          <div className="card self-start p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold">
              <Icon name="pin" className="text-brand" /> Serving businesses online across the UK
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {ukCities.map((c) => (
                <li key={c} className="rounded-full border border-line bg-mist px-4 py-2 text-[15px] font-medium text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Proof (E-E-A-T) */}
      <section aria-labelledby="work-title">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="work-title" title="Real Work and Clear Results">
            <p>
              Good marketing should be easy to check. We show real work, real numbers and real client feedback, so you can see
              exactly what we delivered.
            </p>
          </SectionIntro>
          {caseStudies.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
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
              <h3 className="text-xl font-bold">What every udoso case study shows</h3>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Client", "The real business name and city."],
                  ["Problem", "The problem before our work."],
                  ["Work done", "The website, SEO or ads work we completed."],
                  ["Result", "A real, measurable result with a date range."],
                ].map(([t, d]) => (
                  <div key={t} className="card p-5">
                    <dt className="font-heading font-bold text-ink">{t}</dt>
                    <dd className="mt-1.5 leading-relaxed">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <Link href="/work/" className="link mt-8 inline-flex items-center gap-1.5">
            See how we report our work
            <Icon name="arrow" width={18} height={18} />
          </Link>
        </Container>
      </section>

      {/* About */}
      <section aria-labelledby="about-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <div className="card max-w-4xl p-8 sm:p-10">
            <h2 id="about-title" className="text-3xl font-extrabold leading-tight sm:text-4xl">
              About udoso
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              udoso helps UK businesses grow with websites, mobile apps, SEO, Google Ads and Meta Ads. We focus on simple
              design, honest advice and marketing that brings real enquiries.
            </p>
            {/* TODO: add founder name, role and real experience, a real photo, real qualifications
                and links to real profiles. Do not publish founder details until they are complete. */}
            <Link href="/about/" className="link mt-6 inline-flex items-center gap-1.5">
              More about udoso
              <Icon name="arrow" width={18} height={18} />
            </Link>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section aria-labelledby="pricing-title">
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
                Get a Quote
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-mist">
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
