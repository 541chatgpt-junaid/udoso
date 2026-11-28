import Link from "next/link";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaBand, PageHero, SectionIntro } from "@/components/Sections";
import { services } from "@/content/services";
import { absoluteUrl, breadcrumbSchema, graph, orgId, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About udoso | Digital Marketing Agency UK",
  description:
    "udoso is a UK digital marketing agency for web development, mobile apps, SEO, Google Ads and Meta Ads. Simple design, honest advice and clear reports.",
  path: "/about/",
});

const values: { icon: IconKey; title: string; text: string }[] = [
  { icon: "chat", title: "Simple words", text: "We explain our work in simple English, without jargon." },
  { icon: "clipboard", title: "Clear process", text: "You know the price, the timeline and the next step before work starts." },
  { icon: "layers", title: "Everything works together", text: "We plan your website, SEO and ads together." },
  { icon: "pin", title: "Built for UK customers", text: "We target UK searches, UK locations and UK buying habits." },
];

/**
 * TODO (E-E-A-T): add founder name, role and real experience, a real photo,
 * real qualifications and links to real profiles. Do not publish until complete.
 * Never invent years of experience, awards, client numbers or credentials.
 */
export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
  ];
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          { "@type": "AboutPage", name: "About udoso", url: absoluteUrl("/about/"), about: { "@id": orgId() } },
          breadcrumbSchema(crumbs),
        )}
      />
      <PageHero title="About udoso" eyebrow="Digital Marketing Agency UK" crumbs={crumbs}>
        <p>
          udoso helps UK businesses grow with websites, mobile apps, SEO, Google Ads and Meta Ads. We focus on simple design,
          honest advice and marketing that brings real enquiries.
        </p>
      </PageHero>

      <section aria-labelledby="what-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <h2 id="what-title" className="text-3xl font-extrabold leading-tight sm:text-4xl">
            What Is udoso?
          </h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              udoso is a digital marketing agency that helps businesses across the UK grow online. We build websites and mobile
              apps, improve Google rankings with SEO, and run Google Ads and Meta Ads to bring in new customers.
            </p>
            <p>
              We keep everything in one place. Your website, your Google presence and your ads all work together, so more people
              find you and more people contact you.
            </p>
            <p>We use simple words and clear reports. You always know what we are doing, what it costs, and what result it brings.</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="values-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="values-title" title="How We Work With You" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8ff] text-brand">
                  <Icon name={v.icon} />
                </span>
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="services-title">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="services-title" title="What We Do">
            <p>All meetings and reports are handled online, so we can work with businesses anywhere in the UK.</p>
          </SectionIntro>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.path} className="card flex items-center gap-3 p-5 font-semibold text-ink hover:text-brand">
                  <Icon name={s.icon} className="text-brand" />
                  {s.heading}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
