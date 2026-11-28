/**
 * Demo websites built by udoso. These are DEMOS, not paid client work or client results.
 * Each live URL was opened and confirmed to load (HTTP 200) before it was added.
 *
 * To add a screenshot later, save a real screenshot in public/images/demos/ (WebP, ~1200 × 750)
 * and set `screenshot`. Without one, the card shows a branded preview panel instead.
 * Never invent client names, screenshots, URLs, testimonials, traffic, leads or results.
 */
export type DemoWebsite = {
  name: string;
  /** One short line about the demo. */
  summary: string;
  /** udoso service used to build it. */
  service: string;
  url: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
};

export const demoWebsites: DemoWebsite[] = [
  {
    name: "Swift Recovery Service",
    summary: "Car recovery website demo",
    service: "Web Development",
    url: "https://swift-recovery-service-phi.vercel.app/",
  },
  {
    name: "YM Cars Ltd",
    summary: "Car rental and sales website demo",
    service: "Web Development",
    url: "https://ym-cars-ltd.vercel.app/",
  },
  {
    name: "RS Performance Derby",
    summary: "ECU remapping website demo",
    service: "Web Development",
    url: "https://rs-performance-derby.vercel.app/",
  },
];

/** Only complete entries are shown to visitors. */
export const visibleDemos = () =>
  demoWebsites.filter((d) => d.name.trim() && d.summary.trim() && d.service.trim() && d.url.startsWith("https://"));
