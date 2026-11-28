/**
 * Demo websites built by udoso. These are DEMOS, not paid client work or client results.
 * Each live URL was opened and confirmed to load (HTTP 200) before it was added.
 *
 * Screenshots are real captures of each live demo's homepage (above the fold, desktop 1440 × 900),
 * made with scripts/capture-demo-screenshots.mjs and saved as 1200 × 750 WebP in public/images/demos/.
 * Without a screenshot, the card shows a branded preview panel instead.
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
    screenshot: {
      src: "/images/demos/swift-recovery-service.webp",
      alt: "Screenshot of the Swift Recovery Service demo website homepage",
      width: 1200,
      height: 750,
    },
  },
  {
    name: "YM Cars Ltd",
    summary: "Car rental and sales website demo",
    service: "Web Development",
    url: "https://ym-cars-ltd.vercel.app/",
    screenshot: {
      src: "/images/demos/ym-cars-ltd.webp",
      alt: "Screenshot of the YM Cars Ltd demo website homepage",
      width: 1200,
      height: 750,
    },
  },
  {
    name: "RS Performance Derby",
    summary: "ECU remapping website demo",
    service: "Web Development",
    url: "https://rs-performance-derby.vercel.app/",
    screenshot: {
      src: "/images/demos/rs-performance-derby.webp",
      alt: "Screenshot of the RS Performance Derby demo website homepage",
      width: 1200,
      height: 750,
    },
  },
];

/** Only complete entries are shown to visitors. */
export const visibleDemos = () =>
  demoWebsites.filter((d) => d.name.trim() && d.summary.trim() && d.service.trim() && d.url.startsWith("https://"));
