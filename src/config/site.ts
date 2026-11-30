/**
 * Central site configuration for udoso.
 *
 * TODO (before launch): fill in every empty value below with REAL details.
 * Never invent a domain, email, phone number, address, social profile or date.
 * Empty values are hidden on the site (or link to /contact instead).
 */

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  // Vercel sets this automatically for production deployments.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  // Local development fallback only. Set NEXT_PUBLIC_SITE_URL in production.
  return "http://localhost:3000";
}

type SiteConfig = {
  name: string;
  tagline: string;
  url: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  socialProfiles: string[];
  offerEndDate: string;
  formEndpoint: string;
  ogImage: string;
  logo: string;
};

export const siteConfig: SiteConfig = {
  name: "udoso",
  tagline: "Digital marketing agency for businesses across the UK.",
  url: resolveSiteUrl(),

  /** TODO: real business email, e.g. hello@yourdomain.co.uk */
  email: "",
  /** Phone number, displayed exactly as written. Used for calls and WhatsApp. */
  phone: "+44 7918 756420",
  /** WhatsApp number: digits only with country code (same number as phone). */
  whatsapp: "447918756420",
  /** TODO: real business address. Leave empty to show "Serving businesses across the UK". */
  address: "",
  /** TODO: real social profile URLs (LinkedIn, Instagram, Facebook, etc.) */
  socialProfiles: [],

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

  ogImage: "/images/udoso-digital-marketing-agency-uk-og.jpg",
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

export const mailHref = siteConfig.email ? `mailto:${siteConfig.email}` : "";

/** e.g. "31 December 2026", or "" when no real end date is set. */
export function formatOfferEndDate(): string {
  if (!siteConfig.offerEndDate) return "";
  const d = new Date(`${siteConfig.offerEndDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
