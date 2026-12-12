# Paintocraft website

House painting and home improvement in Pune. Next.js (App Router) + TypeScript + Tailwind CSS v4, built to deploy on Vercel. No backend: the booking form opens WhatsApp with the details pre-filled.

## Run it

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # type check (tsc --noEmit)
```

## Where things live

| What | Where |
|---|---|
| Pages | `src/app/` (`page.tsx` = Home, `services/`, `projects/`, `about/`, `contact/`, `not-found.tsx`) |
| Shared components | `src/components/` (Header, Footer, BookingForm, Gallery + lightbox, Motion helpers) |
| Contact details, nav, Home service and process copy | `src/lib/site.ts` |
| Services page copy | `src/lib/services.ts` |
| Projects gallery list (photo, type, title, area) | `src/lib/projects.ts` |
| Design tokens, fonts, buttons | `src/app/globals.css`, `src/app/layout.tsx` |
| Source content from the old site | `docs/content.md` (untouched record) |
| Every text change made to it | `docs/text-fixes.md` |
| Things still needed from the client | `docs/needs-from-client.md` |

To change the phone number or WhatsApp number, edit `SITE` in `src/lib/site.ts`. The site URL used for the sitemap and Open Graph tags is `SITE.url` there (currently `https://paintocraft.in`; change it if the final domain differs).

## Images

- Real project photos: `public/images/` (clean descriptive names).
- Stock photos: `public/images/stock/` (WebP, max 2000px wide). Originals are kept in `public/images for pentocraft/`, which is git-ignored (not committed or deployed). `scripts/convert-stock.mjs` converts them.
- All images use `next/image`. The lightbox never shows a photo larger than its real width.

## Colour sampling

Each project photo has a colour chip. `scripts/sample-colours.mjs` reads a hand-set crop of the painted wall for every photo (so floors and ceilings are ignored), takes the most common colour in that crop, and writes:

- `src/lib/colours.json` (hex per photo)
- `src/lib/photo-dims.json` (real width/height, used by the lightbox)

Hand-picked values in `src/lib/colour-overrides.json` always win over the sampled ones. To add a project: copy the photo into `public/images/`, add it to `src/lib/projects.ts`, add a crop for it in `scripts/sample-colours.mjs`, then run:

```powershell
node scripts/sample-colours.mjs
```

`src/lib/colours.ts` turns a chip colour into the light tint the page background eases to on scroll.

## SEO assets

`scripts/make-seo-assets.mjs` regenerates the Open Graph image (`src/app/opengraph-image.png`), Twitter image and favicons (`icon.png`, `apple-icon.png`). `sitemap.xml` and `robots.txt` come from `src/app/sitemap.ts` and `src/app/robots.ts`. LocalBusiness (HousePainter) structured data is in `src/app/layout.tsx`.

## Deploying

Import the repo in Vercel (framework preset: Next.js). No environment variables are needed.
