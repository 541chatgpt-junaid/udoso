import type { FAQ } from "../services";

/**
 * Blog post shape. Rules:
 * - Every market figure must come from a named, linked source in `sources`, and the text says
 *   whose figure it is. Never invent statistics, results or client stories.
 * - Worked examples are labelled as examples, not benchmarks.
 * - udoso's own prices are never published here; quotes are given in writing.
 */
export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  after?: string[];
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
  related: { label: string; href: string }[];
  cta: { title: string; text: string };
};
