import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, PageHero, SectionIntro, FeatureIcon } from "@/components/Sections";
import { getService, services } from "@/content/services";
import { absoluteUrl, breadcrumbSchema, faqSchema, graph, orgId, organizationSchema, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

// Pages with their own dedicated route are excluded here (a static route takes precedence).
const DEDICATED_ROUTES = new Set(["web-development", "mobile-app-development", "seo", "google-ads"]);

export function generateStaticParams() {
  return services.filter((s) => !DEDICATED_ROUTES.has(s.slug)).map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: service.path });
}

// TODO (client approval): detailed copy for each service page lives in src/content/services.ts.
export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
    { name: service.name, path: service.path },
  ];

  const schema = graph(
    organizationSchema(),
    {
      "@type": "Service",
      "@id": absoluteUrl(`${service.path}#service`),
      name: service.h1,
      serviceType: service.serviceType,
      description: service.metaDescription,
      url: absoluteUrl(service.path),
      provider: { "@id": orgId() },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      image: absoluteUrl(service.image.src),
    },
    breadcrumbSchema(crumbs),
    faqSchema(service.faqs),
  );

  return (
    <>
      <JsonLd data={schema} />
      <PageHero title={service.h1} eyebrow="udoso services" crumbs={crumbs}>
        {service.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="flex flex-col gap-3 pt-4 sm:flex-row">
          <Link href="/contact/" className="btn btn-primary">
            <Icon name="arrow" width={22} height={22} />
            Get a Quote
          </Link>
          <Link href="/#offer" className="btn btn-outline-light">
            <Icon name="gift" width={22} height={22} />
            Christmas Offer: 20% Off
          </Link>
        </div>
      </PageHero>

      <section aria-labelledby="includes-title">
        <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionIntro id="includes-title" title={`What Our ${service.name} Service Includes`} />
            <div className="mt-6 text-lg">
              <CheckList items={service.includes} />
            </div>
          </div>
          <Image
            src={service.image.src}
            alt={service.image.alt}
            width={service.image.width}
            height={service.image.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="card h-auto w-full p-0"
          />
        </Container>
      </section>

      <section aria-labelledby="process-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="process-title" title="How It Works" />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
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
                <p className="mt-2 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed">
            You receive the full price in writing before work starts, with the Christmas 20% discount applied to our service fee.
          </p>
        </Container>
      </section>

      <section aria-labelledby="faq-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
          <SectionIntro id="faq-title" title={`${service.name} FAQs`} />
          <FaqAccordion faqs={service.faqs} />
        </Container>
      </section>

      <section aria-labelledby="related-title" className="bg-mist">
        <Container className="py-16 sm:py-20">
          <SectionIntro id="related-title" title="Related Services" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <article key={r.slug} className="card flex flex-col p-6">
                <FeatureIcon name={r.icon} size={44} />
                <h3 className="mt-4 text-lg font-bold">{r.heading}</h3>
                <p className="mt-2 flex-1 leading-relaxed">{r.intro[0]}</p>
                <Link href={r.path} className="link mt-5 inline-flex items-center gap-1.5 self-start">
                  {r.cta}
                  <Icon name="arrow" width={18} height={18} />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title={`Ready to Start With ${service.name}?`}
        text="Tell us your business name, your city and what you want to achieve. We will reply with a simple plan and a clear price."
      />
    </>
  );
}
