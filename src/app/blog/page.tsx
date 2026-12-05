import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaBand, PageHero } from "@/components/Sections";
import { blogPosts, postPath } from "@/content/blog";
import { absoluteUrl, breadcrumbSchema, graph, orgId, organizationSchema, pageMetadata, websiteId } from "@/lib/seo";

const meta = {
  title: "Blog | Website, SEO & Ads Guides | udoso Digital Marketing",
  description:
    "Plain-English guides for UK small businesses on website costs, SEO, Google Ads and Meta Ads, with sourced figures and practical checklists.",
  path: "/blog/",
};

export const metadata = pageMetadata(meta);

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: meta.path },
  ];
  const schema = graph(
    organizationSchema(),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "Blog",
      "@id": absoluteUrl(`${meta.path}#blog`),
      name: "udoso Digital Marketing Blog",
      description: meta.description,
      url: absoluteUrl(meta.path),
      publisher: { "@id": orgId() },
      inLanguage: "en-GB",
      blogPost: blogPosts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(postPath(p.slug)), datePublished: p.published })),
    },
    breadcrumbSchema(crumbs),
  );

  return (
    <>
      <JsonLd data={schema} />
      <PageHero title="Guides for UK Small Businesses" eyebrow="udoso Digital Marketing Blog" crumbs={crumbs}>
        <p>Plain-English guides on websites, SEO, Google Ads and Meta Ads. Every market figure is sourced and linked, so you can check it yourself.</p>
      </PageHero>
      <section aria-label="Articles" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <ul className="grid gap-5 md:grid-cols-2">
            {blogPosts.map((p) => (
              <li key={p.slug}>
                <article className="card flex h-full flex-col p-6 sm:p-8">
                  <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand">{p.category}</p>
                  <h2 className="mt-2 text-2xl font-extrabold leading-tight">
                    <Link href={postPath(p.slug)} className="hover:text-brand">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed">{p.description}</p>
                  <p className="mt-auto pt-5 text-sm text-ink/70">
                    <time dateTime={p.updated}>{formatDate(p.updated)}</time> · {p.readingMinutes} min read
                  </p>
                  <p className="pt-3">
                    <Link href={postPath(p.slug)} className="link">
                      Read the guide<span className="sr-only">: {p.title}</span>
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
