import type { Metadata } from "next";
import { phoneE164, siteConfig } from "@/config/site";

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
};

/** Unique title, description, canonical, Open Graph and Twitter tags for a page. */
export function pageMetadata({ title, description, path, ogTitle, ogDescription }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl(siteConfig.ogImage),
    width: 1200,
    height: 630,
    alt: "udoso Digital Marketing logo — Digital Marketing Agency UK",
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: siteConfig.name,
      url,
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: [image.url],
    },
  };
}

export const orgId = () => absoluteUrl("/#organization");
export const websiteId = () => absoluteUrl("/#website");

/** Organization JSON-LD. Unknown contact fields are omitted, never invented. */
export function organizationSchema() {
  const org: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId(),
    name: siteConfig.name,
    alternateName: ["udoso", "udoso Digital Marketing Agency"],
    url: absoluteUrl("/"),
    logo: absoluteUrl(siteConfig.logo),
    description:
      "udoso Digital Marketing is a UK digital marketing agency for web development, mobile app development, SEO, Google Ads and Meta Ads.",
    areaServed: { "@type": "Country", name: "United Kingdom", identifier: "GB" },
    knowsAbout: ["Web development", "Mobile app development", "SEO", "Google Ads", "Meta Ads"],
  };
  if (siteConfig.email) org.email = siteConfig.email;
  if (siteConfig.phone) {
    org.telephone = phoneE164;
    // Same number for calls and WhatsApp. No email, opening hours or reviews are published.
    org.contactPoint = { "@type": "ContactPoint", telephone: phoneE164, contactType: "customer service", areaServed: "GB" };
  }
  if (siteConfig.address) {
    const a = siteConfig.addressParts;
    org.address = {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    };
  }
  if (siteConfig.socialProfiles.length) org.sameAs = siteConfig.socialProfiles.map((p) => p.href);
  const founders = siteConfig.leadership.filter((p) => p.role === "Founder");
  if (founders.length) org.founder = founders.map((p) => ({ "@id": personId(p.id) }));
  if (siteConfig.leadership.length) org.employee = siteConfig.leadership.map((p) => ({ "@id": personId(p.id) }));
  return org;
}

export const personId = (id: string) => absoluteUrl(`/about/#${id}`);

/** Person JSON-LD for each udoso leader (name and role only; nothing invented). */
export function leadershipSchema() {
  return siteConfig.leadership.map((p) => ({
    "@type": "Person",
    "@id": personId(p.id),
    name: p.name,
    jobTitle: p.role,
    worksFor: { "@id": orgId() },
    url: absoluteUrl(`/about/#${p.id}`),
  }));
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** FAQPage JSON-LD built from the exact visible questions and answers. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
