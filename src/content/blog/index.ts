import { appCostUk } from "./appCostUk";
import { facebookAdsCostUk } from "./facebookAdsCostUk";
import { googleAdsCostUk } from "./googleAdsCostUk";
import { seoCostUk } from "./seoCostUk";
import type { BlogPost } from "./types";
import { websiteCostUk } from "./websiteCostUk";

/** All posts, newest first. Adding a post here adds it to /blog/, its route and the sitemap. */
export const blogPosts: BlogPost[] = [appCostUk, facebookAdsCostUk, seoCostUk, websiteCostUk, googleAdsCostUk];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const postPath = (slug: string) => `/blog/${slug}/`;
