# udoso website

The official website for udoso, a digital marketing agency serving businesses across the UK.
It is built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Production check: `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm start`.

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Live site URL, no trailing slash. Used for canonical URLs, the sitemap, Open Graph and schema. It is read at build time. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | When ready | Contact form endpoint that accepts a JSON POST. While it is empty, the form validates but does not send. |

## Where things live

- `udoso-homepage-content.md`: the source of truth for homepage copy
- `src/config/site.ts`: contact details, social profiles, offer end date (empty values stay hidden)
- `src/content/services.ts`: service page copy and FAQs
- `src/content/home.ts`: homepage FAQs, UK cities and case studies (real ones only)
- `scripts/make-logos.py`: builds the transparent and white logo files from the original logo
- `scripts/generate-images.mjs`: regenerates the illustrations and the social share image
