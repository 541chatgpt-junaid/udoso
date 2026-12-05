import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Container, CtaBand, PageHero, SectionIntro } from "@/components/Sections";
import { siteConfig } from "@/config/site";
import { blogPosts, getPost, postPath } from "@/content/blog";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqSchema,
  graph,
  leadershipSchema,
  orgId,
  organizationSchema,
  pageMetadata,
  personId,
  websiteId,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const base = pageMetadata({ title: `${post.metaTitle} | udoso Digital Marketing`, description: post.description, path: postPath(post.slug), ogTitle: post.metaTitle });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.published, modifiedTime: post.updated },
  };
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const path = postPath(post.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog/" },
    { name: post.metaTitle.replace(/ \(2026.*\)$/, ""), path },
  ];

  const author = post.authorId ? siteConfig.leadership.find((p) => p.id === post.authorId) : undefined;

  const schema = graph(
    organizationSchema(),
    ...(author ? leadershipSchema() : []),
    { "@type": "WebSite", "@id": websiteId(), name: "udoso Digital Marketing", url: absoluteUrl("/"), publisher: { "@id": orgId() }, inLanguage: "en-GB" },
    {
      "@type": "BlogPosting",
      "@id": absoluteUrl(`${path}#article`),
      headline: post.title,
      description: post.description,
      url: absoluteUrl(path),
      mainEntityOfPage: absoluteUrl(path),
      datePublished: post.published,
      dateModified: post.updated,
      articleSection: post.category,
      inLanguage: "en-GB",
      image: absoluteUrl(siteConfig.ogImage),
      author: { "@id": author ? personId(author.id) : orgId() },
      publisher: { "@id": orgId() },
      citation: post.sources.map((s) => s.url),
    },
    breadcrumbSchema(crumbs),
    faqSchema(post.faqs),
  );

  return (
    <>
      <JsonLd data={schema} />
      <PageHero title={post.title} eyebrow={post.category} crumbs={crumbs}>
        <p className="text-base text-white/80">
          {author ? (
            <>
              By{" "}
              <Link href={`/about/#${author.id}`} className="font-semibold text-white underline-offset-4 hover:underline">
                {author.name}
              </Link>
              , {author.role} of {siteConfig.name}
            </>
          ) : (
            <>By the {siteConfig.name} team</>
          )}{" "}
          · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {post.readingMinutes} min read
        </p>
      </PageHero>

      <article className="bg-white">
        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <aside aria-label="Quick answer" className="card border-l-4 border-l-brand p-6 sm:p-7">
              <p className="font-heading text-sm font-bold uppercase tracking-wider text-brand">Quick answer</p>
              <p className="mt-2 text-lg leading-relaxed">{post.summary}</p>
            </aside>

            <div className="mt-8 space-y-4 text-lg leading-relaxed">
              {post.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <nav aria-labelledby="toc-title" className="mt-8 rounded-2xl bg-mist p-6">
              <p id="toc-title" className="font-heading font-bold text-ink">
                In this guide
              </p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                {post.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="link">
                      {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#faq-title" className="link">
                    Frequently asked questions
                  </a>
                </li>
              </ol>
            </nav>

            {post.sections.map((s) => (
              <section key={s.heading} aria-labelledby={slugify(s.heading)} className="mt-12">
                <h2 id={slugify(s.heading)} className="scroll-mt-28 text-3xl font-extrabold leading-tight">
                  {s.heading}
                </h2>
                {s.paragraphs && (
                  <div className="mt-4 space-y-4 text-lg leading-relaxed">
                    {s.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
                {s.table && (
                  <div className="mt-6 overflow-x-auto rounded-2xl border border-brand/10">
                    <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                      <caption className="bg-mist px-4 py-3 text-left font-heading font-bold text-ink">{s.table.caption}</caption>
                      <thead>
                        <tr>
                          {s.table.head.map((h) => (
                            <th key={h} scope="col" className="border-b border-brand/10 px-4 py-3 font-heading font-bold text-ink">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r[0]} className="border-b border-brand/10 last:border-0">
                            {r.map((cell, i) =>
                              i === 0 ? (
                                <th key={i} scope="row" className="px-4 py-3 font-semibold text-ink">
                                  {cell}
                                </th>
                              ) : (
                                <td key={i} className="px-4 py-3">
                                  {cell}
                                </td>
                              ),
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.list && (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed marker:text-brand">
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.after && (
                  <div className="mt-5 space-y-4 text-lg leading-relaxed">
                    {s.after.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section aria-labelledby="sources-title" className="mt-12 rounded-2xl bg-mist p-6">
              <h2 id="sources-title" className="text-xl font-extrabold">
                Sources
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px]">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-ink/70">Figures are from the sources above at the time of writing. Prices change, so always check current prices and get written quotes.</p>
            </section>

            <nav aria-labelledby="related-title" className="mt-10">
              <h2 id="related-title" className="text-xl font-extrabold">
                Related
              </h2>
              <ul className="mt-3 space-y-2">
                {post.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="link">
                      {r.label}
                      <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </article>

      <section aria-labelledby="faq-title" className="bg-mist">
        <Container className="py-14 sm:py-16">
          <SectionIntro id="faq-title" title="Frequently Asked Questions" center />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion faqs={post.faqs} />
          </div>
        </Container>
      </section>

      <CtaBand title={post.cta.title} text={post.cta.text} />
    </>
  );
}
