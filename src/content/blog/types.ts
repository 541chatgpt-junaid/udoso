import type { FAQ } from "../services";

/**
 * Blog post shape. Rules:
 * - Every market figure must come from a named, linked source in `sources`, and the text says
 *   whose figure it is. Never invent statistics, results or client stories.
 * - Worked examples are labelled as examples, not benchmarks.
 * - udoso's own prices are only shown when they come from the published service-page data
 *   (for example mtPackages), so the blog and the service page never disagree.
 * - Paragraphs and list items may contain internal or external links written as [label](/path/).
 */
export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  after?: string[];
  /** Optional call-to-action box shown at the end of the section. */
  cta?: BlogCta;
};

export type BlogCta = {
  title: string;
  text: string;
  primary: { label: string; href: string };
  /** "whatsapp" uses the site WhatsApp link. */
  secondary?: { label: string; href: string } | "whatsapp";
};

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** ISO dates. */
  published: string;
  updated: string;
  readingMinutes: number;
  category: string;
  /** Optional author: an id from siteConfig.leadership. Without it the byline is the udoso team. */
  authorId?: string;
  /** Short answer shown first (good for featured snippets and AI answers). */
  summary: string;
  intro: string[];
  sections: BlogSection[];
  faqs: FAQ[];
  sources: { label: string; url: string }[];
  /** Internal links to services, local pages and other guides. Optional `text` shows a one-line description. */
  related: { label: string; href: string; text?: string }[];
  cta: { title: string; text: string };
  /** Optional button under the byline in the page header. */
  heroCta?: { label: string; href: string };
};
