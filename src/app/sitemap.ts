import type { MetadataRoute } from "next";
import { localPages } from "@/content/localPages";
import { services } from "@/content/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.9 },
    ...services.map((s) => ({ path: s.path, priority: 0.9 })),
    ...localPages.map((p) => ({ path: p.path, priority: 0.8 })),
    { path: "/work/", priority: 0.6 },
    { path: "/about/", priority: 0.6 },
    { path: "/contact/", priority: 0.8 },
    { path: "/privacy-policy/", priority: 0.2 },
    { path: "/terms/", priority: 0.2 },
  ];
  const lastModified = new Date();
  return pages.map((p) => ({ url: absoluteUrl(p.path), lastModified, priority: p.priority }));
}
