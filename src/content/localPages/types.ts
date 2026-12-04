import type { IconKey } from "@/components/Icon";
import type { FAQ } from "../services";

/**
 * Shared shape for every local landing page (/web-design-bradford/, /seo-leeds/ ...).
 *
 * Rules for local pages:
 * - udoso is based in Bradford only. Pages for other towns say so plainly and never claim an
 *   office, team or clients there.
 * - Each page targets ONE keyword cluster (see docs in the keyword map) so pages do not compete.
 * - No prices, timelines, ranking promises, results, reviews or client names that are not real.
 */
export type LocalPage = {
  path: string;
  /** Short name for breadcrumbs and links, e.g. "SEO Leeds". */
  name: string;
  /** Town or area the page is about. */
  place: string;
  /** True only for Bradford, where udoso's address is. Controls the local business schema. */
  basedHere: boolean;
  serviceType: string;
  /** Breadcrumb parent. Defaults to the West Yorkshire hub ("Areas We Cover"). */
  parentCrumb?: { name: string; path: string };
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };
  hero: { eyebrow: string; h1: string; paragraphs: string[]; panelTitle: string; panel: string[] };
  intro: { heading: string; paragraphs: string[] };
  who: { heading: string; paragraphs: string[]; list: string[] };
  includes: { heading: string; intro: string; items: { icon: IconKey; title: string; text: string }[] };
  local: { heading: string; paragraphs: string[]; link?: { label: string; href: string } };
  areas: { heading: string; text: string; list: string[] };
  showDemos: boolean;
  how: { heading: string; steps: { title: string; text: string }[] };
  pricing: { heading: string; paragraphs: string[]; factors: string[] };
  faqTitle: string;
  faqs: FAQ[];
  related: { heading: string; items: { icon: IconKey; title: string; text: string; href: string; label: string }[] };
  cta: { title: string; text: string };
};
