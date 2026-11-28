// Downloads the stock photos (Unsplash License: free for commercial use, no attribution
// required) and converts them to compressed WebP at the sizes in the image plan.
// Run: node scripts/fetch-photos.mjs   (needs network access to images.unsplash.com)
import sharp from "sharp";
import { writeFileSync } from "node:fs";

export const photos = [
  { out: "udoso-digital-marketing-agency-uk-hero", id: "1460925895917-afdab827c52f", w: 1600, h: 1000 },
  { out: "web-development-services-uk", id: "1541462608143-67571c6738dd", w: 1200, h: 800 },
  { out: "mobile-app-development-uk", id: "1432888498266-38ffec3eaf0a", w: 1200, h: 800 },
  { out: "seo-services-uk-google-growth", id: "1551288049-bebda4e38f71", w: 1200, h: 800 },
  { out: "google-ads-management-uk", id: "1526628953301-3e589a6a8b74", w: 1200, h: 800 },
  { out: "meta-ads-facebook-instagram-uk", id: "1611926653458-09294b3142bf", w: 1200, h: 800 },
];

for (const p of photos) {
  const url = `https://images.unsplash.com/photo-${p.id}?w=${p.w * 2}&fm=jpg&q=90`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${p.out}: HTTP ${res.status}`);
  const src = Buffer.from(await res.arrayBuffer());
  const webp = await sharp(src)
    .resize(p.w, p.h, { fit: "cover", position: "attention" })
    .webp({ quality: 74, effort: 6 })
    .toBuffer();
  writeFileSync(`public/images/${p.out}.webp`, webp);
  console.log(`${p.out}.webp  ${p.w}x${p.h}  ${(webp.length / 1024).toFixed(0)} KB  (unsplash photo-${p.id})`);
}
