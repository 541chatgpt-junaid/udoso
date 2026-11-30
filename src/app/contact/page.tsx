import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Container, HeroGlow, PageHero } from "@/components/Sections";
import { mapsHref, phoneDisplay, siteConfig, telHref, whatsappHref } from "@/config/site";
import { absoluteUrl, breadcrumbSchema, graph, orgId, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact udoso | Get a Quote for Web, SEO & Ads",
  description:
    "Contact udoso for a clear quote on web development, mobile apps, SEO, Google Ads or Meta Ads. Tell us your business, your city and your goal.",
  path: "/contact/",
});

/*
 * Layout follows the approved reference: form card on the left; "Prefer to Talk?" card and
 * contact detail cards on the right. Only real details are shown (phone/WhatsApp and address from
 * the site config). No email card or opening hours until real details exist.
 */

function DetailCard({ icon, label, children }: { icon: IconKey; label: string; children: React.ReactNode }) {
  return (
    <div className="card flex items-start gap-4 p-5">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist">
        <Icon name={icon} width={22} height={22} gradient />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink/65">{label}</p>
        <div className="mt-0.5 font-heading text-lg font-bold text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact/" },
  ];
  const a = siteConfig.addressParts;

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

      <section aria-label="Contact form and details" className="bg-mist">
        <Container className="grid items-start gap-8 py-14 sm:py-16 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
          {/* Left: form */}
          <ContactForm endpoint={siteConfig.formEndpoint} />

          {/* Right: talk card + contact details + location */}
          <div className="space-y-5">
            {telHref && whatsappHref && (
              <section
                aria-labelledby="talk-title"
                className="bg-dark-gradient relative overflow-hidden rounded-2xl p-6 text-white/85 shadow-lift sm:p-7"
              >
                <HeroGlow sparks={false} />
                <div className="relative">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                    <Icon name="call" width={24} height={24} />
                  </span>
                  <h2 id="talk-title" className="mt-4 text-2xl font-extrabold text-white">
                    Prefer to Talk?
                  </h2>
                  <p className="mt-2 leading-relaxed">Call or message us on WhatsApp to talk about your project.</p>
                  <a href={telHref} className="btn btn-primary mt-5 w-full">
                    <Icon name="call" width={22} height={22} />
                    {`Call ${phoneDisplay}`}
                  </a>
                  <p className="mt-4 text-center text-[15px]">
                    <a href={whatsappHref} rel="noopener" className="font-semibold text-white underline underline-offset-4 hover:decoration-2">
                      Message on WhatsApp
                    </a>
                    {`: ${phoneDisplay}`}
                  </p>
                </div>
              </section>
            )}

            {telHref && (
              <DetailCard icon="call" label="Phone">
                <a href={telHref} className="hover:text-brand hover:underline underline-offset-4">
                  {phoneDisplay}
                </a>
              </DetailCard>
            )}
            {whatsappHref && (
              <DetailCard icon="whatsapp" label="WhatsApp">
                <a href={whatsappHref} rel="noopener" className="hover:text-brand hover:underline underline-offset-4">
                  {phoneDisplay}
                </a>
              </DetailCard>
            )}
            {siteConfig.address && (
              <DetailCard icon="pin" label="Address">
                <address className="not-italic">{siteConfig.address}</address>
              </DetailCard>
            )}

            {siteConfig.address && (
              <section aria-labelledby="location-title" className="pt-2">
                <h2 id="location-title" className="text-xl font-extrabold">
                  Our Location
                </h2>
                <div className="card mt-3 p-5">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-lg font-extrabold text-brand">{a.countryCode}</span>
                    <div>
                      <h3 className="text-lg font-bold">{a.locality}</h3>
                      <p className="text-sm text-ink/65">{a.country}</p>
                    </div>
                  </div>
                  <address className="mt-3 not-italic leading-relaxed">
                    {`${a.street}, ${a.locality} ${a.postalCode}, ${a.country}`}
                  </address>
                  <p className="mt-1 text-sm font-semibold text-brand">GMT / BST</p>
                  {mapsHref && (
                    <p className="mt-3">
                      <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="link">
                        View on Google Maps
                        <span aria-hidden="true">&nbsp;→</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
