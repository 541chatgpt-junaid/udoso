/**
 * Central site configuration for udoso.
 *
 * TODO (before launch): fill in every empty value below with REAL details.
 * Never invent a domain, email, phone number, address, social profile or date.
 * Empty values are hidden on the site (or link to /contact instead).
 */

/** Live production domain. The root domain (udoso.co.uk) redirects to www. */
const PRODUCTION_URL = "https://www.udoso.co.uk";

function resolveSiteUrl(): string {
  // Optional override (for example a staging domain). Defaults to the live domain, so canonical,
  // Open Graph, sitemap, robots and schema URLs always use https://www.udoso.co.uk.
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  return PRODUCTION_URL;
}

function resolveGtmId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  if (fromEnv) return /^GTM-[A-Z0-9]+$/.test(fromEnv) ? fromEnv : "";
  return "GTM-N7L7FC8H";
}

type SiteConfig = {
  name: string;
  tagline: string;
  url: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  /** Structured parts of the address (used for schema and the contact page). */
  addressParts: { street: string; locality: string; postalCode: string; country: string; countryCode: string };
  /** Official udoso profiles. Shown as footer icons and used as schema sameAs. */
  socialProfiles: { label: "Facebook" | "LinkedIn" | "Instagram"; href: string }[];
  /** Real people who run udoso (provided by udoso). Used on About, author bylines and schema. */
  leadership: { name: string; role: string; id: string }[];
  offerEndDate: string;
  formEndpoint: string;
  /** Google Tag Manager container ID. */
  gtmId: string;
  ogImage: string;
  logo: string;
};

export const siteConfig: SiteConfig = {
  name: "udoso Digital Marketing",
  tagline: "Digital marketing agency for businesses across the UK.",
  url: resolveSiteUrl(),

  /** Business email (Cloudflare domain mailbox). */
  email: "info@udoso.co.uk",
  /** Phone number, displayed exactly as written. Used for calls and WhatsApp. */
  phone: "+44 7918 756420",
  /** WhatsApp number: digits only with country code (same number as phone). */
  whatsapp: "447918756420",
  /** Business address (provided by udoso). */
  address: "6 Club Street, Bradford BD7 2PB",
  addressParts: {
    street: "6 Club Street",
    locality: "Bradford",
    postalCode: "BD7 2PB",
    country: "United Kingdom",
    countryCode: "GB",
  },
  socialProfiles: [
    { label: "Facebook", href: "https://www.facebook.com/udosouk/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/udoso/" },
    { label: "Instagram", href: "https://www.instagram.com/udosodigitalmarketing/" },
  ],

  leadership: [
    { name: "Mohsin Ikhlaq", role: "Founder", id: "mohsin-ikhlaq" },
    { name: "Junaid Mazhar", role: "CEO", id: "junaid-mazhar" },
  ],

  /**
   * Christmas offer end date in ISO format, e.g. "2026-12-31".
   * TODO: set the real end date. While empty, the site says "Limited time offer".
   */
  offerEndDate: "",

  /**
   * Contact form endpoint (e.g. Formspree, Basin, or your own API route).
   * TODO: set NEXT_PUBLIC_FORM_ENDPOINT. While empty, the form validates but does not send.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() ?? "",
  // Container for www.udoso.co.uk. NEXT_PUBLIC_GTM_ID can override it (set it to "off" to disable).
  gtmId: resolveGtmId(),

  ogImage: "/images/udoso-logo-og.jpg",
  logo: "/images/udoso-logo.png",
};

/** Single source for the phone number shown on the site and its links (calls + WhatsApp). */
export const phoneDisplay = siteConfig.phone; // "+44 7918 756420"
/** E.164 form, e.g. "+447918756420" (used in tel: links and schema). */
export const phoneE164 = siteConfig.phone.replace(/[^\d+]/g, "");
export const telHref = phoneE164 ? `tel:${phoneE164}` : "";
export const whatsappHref = siteConfig.whatsapp
  ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`
  : "";
/** Every "Claim 20% Off" link carries the offer reference to the contact form. */
export const offerHref = "/contact/?offer=christmas-20";

/** Google Maps search link for the business address. */
export const mapsHref = siteConfig.address
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`
  : "";

export const mailHref = siteConfig.email ? `mailto:${siteConfig.email}` : "";

/** e.g. "31 December 2026", or "" when no real end date is set. */
export function formatOfferEndDate(): string {
  if (!siteConfig.offerEndDate) return "";
  const d = new Date(`${siteConfig.offerEndDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
