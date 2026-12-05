import { ContactForm } from "@/components/ContactForm";
import { Icon, type IconKey } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Container, HeroGlow, PageHero } from "@/components/Sections";
import { mailHref, mapsHref, phoneDisplay, siteConfig, telHref, whatsappHref } from "@/config/site";
import { absoluteUrl, breadcrumbSchema, graph, orgId, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact udoso Digital Marketing | Get a Quote for Web, SEO & Ads",
  description:
    "Contact udoso Digital Marketing for a clear quote on web development, mobile apps, SEO, Google Ads or Meta Ads. Tell us your business, your city and your goal.",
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

/** Compact panel on the right of the hero: call/WhatsApp plus the three steps to get started. */
const HERO_STEPS = ["Message us", "Scope and price confirmed in writing", "Then we start"];

function HeroContactPanel() {
  return (
    <aside
      aria-labelledby="hero-panel-title"
      className="rounded-2xl border border-white/15 bg-white/5 p-6 text-white/85 backdrop-blur-sm sm:p-7"
    >
      <h2 id="hero-panel-title" className="text-xl font-extrabold text-white">
        Talk to Us Directly
      </h2>
      {(telHref || whatsappHref) && (
        <ul className="mt-4 space-y-3">
          {telHref && (
            <li>
              <a href={telHref} className="flex min-h-11 items-center gap-3 font-semibold text-white hover:underline underline-offset-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                  <Icon name="call" width={20} height={20} />
                </span>
                {`Call ${phoneDisplay}`}
              </a>
            </li>
          )}
          {whatsappHref && (
            <li>
              <a href={whatsappHref} rel="noopener" className="flex min-h-11 items-center gap-3 font-semibold text-white hover:underline underline-offset-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                  <Icon name="whatsapp" width={20} height={20} />
                </span>
                {`WhatsApp ${phoneDisplay}`}
              </a>
            </li>
          )}
        </ul>
      )}
      <h3 className="mt-6 border-t border-white/15 pt-5 text-sm font-bold uppercase tracking-wide text-white/70">How it works</h3>
      <ol className="mt-3 space-y-3">
        {HERO_STEPS.map((step, i) => (
          <li key={step} className="flex items-center gap-3 text-[15px]">
            <span className="bg-brand-gradient inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-sm font-extrabold text-white">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </aside>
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
          { "@type": "ContactPage", name: "Contact udoso Digital Marketing", url: absoluteUrl("/contact/"), about: { "@id": orgId() } },
          breadcrumbSchema(crumbs),
        )}
      />
      <PageHero title="Contact udoso Digital Marketing" eyebrow="Get a Quote" crumbs={crumbs} aside={<HeroContactPanel />}>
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
            {mailHref && (
              <DetailCard icon="mail" label="Email">
                <a href={mailHref} className="hover:text-brand hover:underline underline-offset-4">
                  {siteConfig.email}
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
