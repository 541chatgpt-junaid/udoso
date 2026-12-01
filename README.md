# udoso website

The official website for udoso, a digital marketing agency serving businesses across the UK.
It is built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: override NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Production check: `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm start`.

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | Optional override for the site URL (no trailing slash). Defaults to `https://www.udoso.co.uk`. Used for canonical URLs, the sitemap, robots, Open Graph and schema. Read at build time. |
| `NEXT_PUBLIC_GTM_ID` | No | Optional Google Tag Manager container ID override. Defaults to `GTM-N7L7FC8H`; set to `off` to disable GTM. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | When ready | Contact form endpoint that accepts a JSON POST. While it is empty, the form validates but does not send. |

## Where things live

- `udoso-homepage-content.md`: the source of truth for homepage copy
- `src/config/site.ts`: contact details, social profiles, offer end date (empty values stay hidden)
- `src/content/services.ts`: service page copy and FAQs
- `src/content/home.ts`: homepage FAQs, UK cities and case studies (real ones only)
- `scripts/make-logos.py`: builds the transparent and white logo files from the original logo
- `scripts/fetch-photos.mjs`: downloads the page photos and converts them to WebP (run with `NODE_USE_ENV_PROXY=1` behind a proxy)
- `scripts/generate-images.mjs`: regenerates the social share image

## Photo credits and licence

The hero and service photos are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license) (free for commercial use, attribution not required).
The photo IDs are listed in `scripts/fetch-photos.mjs`. They are generic stock photos: they do not show udoso clients or results.
