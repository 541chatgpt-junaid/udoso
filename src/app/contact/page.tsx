import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { CheckList, Container, PageHero, offerDeadlineSentence } from "@/components/Sections";
import { Icon } from "@/components/Icon";
import { phoneDisplay, siteConfig, telHref, whatsappHref } from "@/config/site";
import { absoluteUrl, breadcrumbSchema, graph, orgId, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact udoso | Get a Quote for Web, SEO & Ads",
  description:
    "Contact udoso for a clear quote on web development, mobile apps, SEO, Google Ads or Meta Ads. Tell us your business, your city and your goal.",
  path: "/contact/",
});

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ];
  const hasDirect = Boolean(telHref && whatsappHref);

  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(),
          { "@type": "ContactPage", name: "Contact udoso", url: absoluteUrl("/contact/"), about: { "@id": orgId() } },
          breadcrumbSchema(crumbs),
        )}
      />
      <PageHero title="Contact udoso" eyebrow="Get a Quote" crumbs={crumbs}>
        <p>
          Send us a message with your business name, your city and the service you need. We will reply with the next step and a
          clear quote.
        </p>
      </PageHero>

      <section aria-labelledby="form-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="form-title" className="mb-6 text-2xl font-extrabold sm:text-3xl">
              Tell Us Your Goal
            </h2>
            <ContactForm endpoint={siteConfig.formEndpoint} />
          </div>
          <aside className="space-y-6" aria-label="What happens next">
            <div className="card p-6 sm:p-8">
              <h2 className="text-xl font-bold">What happens next</h2>
              <ol className="mt-5 space-y-4">
                <li>
                  <h3 className="font-bold">1. We reply with simple questions</h3>
                  <p className="mt-1 leading-relaxed">We reply with simple questions and a clear next step.</p>
                </li>
                <li>
                  <h3 className="font-bold">2. You get a clear plan and price</h3>
                  <p className="mt-1 leading-relaxed">
                    You receive a simple plan with the service, timeline and final price in writing.
                  </p>
                </li>
              </ol>
            </div>
            <div className="bg-dark-gradient rounded-2xl p-6 text-white/85 shadow-lift sm:p-8">
              <h2 className="text-xl font-bold text-white">Christmas Offer: 20% Off All Services</h2>
              <p className="mt-3 leading-relaxed">{offerDeadlineSentence()}</p>
              <div className="mt-4 text-[15px]">
                <CheckList
                  light
                  items={[
                    "20% off applies to udoso service fees only.",
                    "Google and Meta ad spend is paid to the ad platforms and is not discounted.",
                  ]}
                />
              </div>
            </div>
            {hasDirect && (
              <div className="card p-6 sm:p-8">
                <h2 className="text-xl font-bold">Other ways to reach us</h2>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-3">
                    <Icon name="call" width={22} height={22} gradient className="mt-0.5 shrink-0" />
                    <span>
                      Prefer to talk?{" "}
                      <a href={telHref} className="link whitespace-nowrap">
                        {`Call ${phoneDisplay}`}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon name="whatsapp" width={22} height={22} gradient className="mt-0.5 shrink-0" />
                    <span>
                      <a href={whatsappHref} className="link" rel="noopener">
                        Message on WhatsApp
                      </a>
                      {": "}
                      <span className="whitespace-nowrap">{phoneDisplay}</span>
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </aside>
        </Container>
      </section>
    </>
  );
}
