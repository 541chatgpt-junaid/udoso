/**
 * Demo websites built by udoso. These are DEMOS, not paid client results.
 *
 * TODO: add real demo entries. For each demo provide:
 *   - name: the demo website name
 *   - service: the udoso service used (e.g. "Web Development")
 *   - screenshot: a real screenshot saved in public/images/demos/ (WebP, ~1200 × 750)
 *   - url: the live demo URL (optional; the card shows no link without one)
 * Never invent client names, screenshots, URLs, testimonials, traffic, leads or results.
 * Entries without a name, service and screenshot are hidden from visitors.
 */
export type DemoWebsite = {
  name: string;
  service: string;
  screenshot: { src: string; alt: string; width: number; height: number };
  url?: string;
};

export const demoWebsites: DemoWebsite[] = [];

export const visibleDemos = () =>
  demoWebsites.filter((d) => d.name.trim() && d.service.trim() && d.screenshot?.src);
