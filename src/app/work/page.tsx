import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, CtaBand, PageHero, SectionIntro } from "@/components/Sections";
import { caseStudies } from "@/content/home";
import { absoluteUrl, breadcrumbSchema, graph, orgId, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work | udoso Digital Marketing",
  description:
    "See how udoso Digital Marketing presents real client work: the business, the problem, the work done and a real, measurable result with a date range.",
  path: "/work/",
});

/**
 * TODO: add real, approved case studies in src/content/home.ts.
 * Never publish invented clients, logos, numbers, testimonials or results.
 */
export default function WorkPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work/" },
  ];
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", name: "udoso Digital Marketing work", url: absoluteUrl("/work/"), about: { "@id": orgId() } },
          breadcrumbSchema(crumbs),
        )}
      />
      <PageHero title="Real Work and Clear Results" eyebrow="Our work" crumbs={crumbs}>
        <p>
          Good marketing should be easy to check. We show real work, real numbers and real client feedback, so you can see
          exactly what we delivered.
        </p>
      </PageHero>

      {caseStudies.length > 0 && (
        <section aria-labelledby="cases-title">
          <Container className="py-16 sm:py-20">
            <SectionIntro id="cases-title" title="Case Studies" />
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
          </Container>
        </section>
      )}

      <section aria-labelledby="format-title" className={caseStudies.length ? "bg-mist" : ""}>
        <Container className="py-16 sm:py-20">
          <SectionIntro id="format-title" title="What Every udoso Digital Marketing Case Study Shows">
            <p>We only publish projects that are real and can be checked, with the client’s approval.</p>
          </SectionIntro>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Client", "The real business name and city."],
              ["Problem", "The problem before our work."],
              ["Work done", "The website, app, SEO or ads work we completed."],
              ["Result", "A real, measurable result with a date range."],
            ].map(([t, d]) => (
              <div key={t} className="card p-6">
                <dt className="font-heading text-lg font-bold text-ink">{t}</dt>
                <dd className="mt-2 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="measure-title" className="bg-mist">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
          <SectionIntro id="measure-title" title="How We Measure Results">
            <p>
              We track calls, leads and sales after launch. Then we improve the pages and ads that bring the best results.
            </p>
          </SectionIntro>
          <div className="card p-6 sm:p-8">
            <h3 className="text-lg font-bold">Every report shows</h3>
            <div className="mt-5">
              <CheckList items={["What was done", "What it cost", "What changed"]} />
            </div>
            <p className="mt-6">
              Want to talk about your project? <Link href="/contact/" className="link">Contact udoso Digital Marketing</Link>.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
