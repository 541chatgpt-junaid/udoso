import { digitalMarketingBradford, googleAdsBradford, metaAdsBradford, seoBradford, webDesignBradford } from "./bradford";
import type { LocalPage } from "./types";
import { digitalMarketingLeeds, seoLeeds, webDesignHalifax, webDesignHuddersfield, webDesignLeeds, webDesignWestYorkshire } from "./westYorkshire";

/**
 * Every local landing page, in the order they are linked. One keyword cluster per page:
 * see the comment above each page object. Adding a page here adds it to the sitemap,
 * the footer and the "Other areas and services" links; it also needs a route folder in src/app.
 */
export const localPages: LocalPage[] = [
  webDesignBradford,
  seoBradford,
  digitalMarketingBradford,
  googleAdsBradford,
  metaAdsBradford,
  webDesignLeeds,
  seoLeeds,
  digitalMarketingLeeds,
  webDesignHuddersfield,
  webDesignHalifax,
  webDesignWestYorkshire,
];

export const getLocalPage = (path: string) => {
  const page = localPages.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown local page: ${path}`);
  return page;
};
