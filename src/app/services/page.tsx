import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, PageHero } from "@/components/Sections";
import { services } from "@/content/services";
import { absoluteUrl, breadcrumbSchema, graph, orgId, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Digital Marketing Services UK | Web, Apps, SEO & Ads | udoso",
  description:
    "Explore udoso services for UK businesses: web development, mobile app development, SEO, Google Ads and Meta Ads. One team, clear process, clear reports.",
  path: "/services/",
});

export default function ServicesPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services/" },
  ];
  const schema = graph(
    {
      "@type": "ItemList",
      name: "udoso digital marketing services",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(s.path),
        name: s.h1,
      })),
    },
    {
      "@type": "CollectionPage",
      name: "Digital Marketing Services UK",
      url: absoluteUrl("/services/"),
      about: { "@id": orgId() },
    },
    breadcrumbSchema(crumbs),
  );

  return (
    <>
      <JsonLd data={schema} />
      <PageHero title="Digital Marketing Services UK" eyebrow="Our services" crumbs={crumbs}>
        <p>
          Choose one service or combine services for faster growth. Every service is built around one goal: more customers for
          your business.
        </p>
      </PageHero>
      <section aria-label="All services">
        <Container className="space-y-8 py-16 sm:py-20">
          {services.map((s, i) => (
            <article key={s.slug} className="card grid overflow-hidden lg:grid-cols-2">
              <Image
                src={s.image.src}
                alt={s.image.alt}
                width={s.image.width}
                height={s.image.height}
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 600px, 100vw"
                className={`h-full w-full object-cover ${i % 2 ? "lg:order-2" : ""}`}
              />
              <div className="p-6 sm:p-10">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8ff] text-brand">
                  <Icon name={s.icon} />
                </span>
                <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                  <Link href={s.path} className="hover:text-brand">
                    {s.heading}
                  </Link>
                </h2>
                <p className="mt-3 text-lg leading-relaxed">{s.summary}</p>
                <div className="mt-5">
                  <CheckList items={s.includes} />
                </div>
                <Link href={s.path} className="btn btn-outline mt-7">
                  {s.cta}
                  <Icon name="arrow" width={18} height={18} />
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
