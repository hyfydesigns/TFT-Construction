# The Finishing Touch Contracting Services — Website

A Next.js 15 + Sanity.io website for a Houston general contractor. Mobile-first, SEO-optimized,
and fully manageable through the embedded Sanity Studio at `/studio`.

## Stack

- **Next.js 15** — App Router, Server Components, Server Actions
- **TypeScript**
- **Tailwind CSS** — mobile-first with custom charcoal + brand-red palette
- **Sanity.io v3** — headless CMS, embedded Studio at `/studio`
- **Resend** — transactional email for lead notifications
- **Vercel** — hosting + ISR + on-demand revalidation
- **Framer Motion** — subtle animations
- **Radix UI** — accessible dialog / sheet primitives
- **React Hook Form + Zod** — validated forms

## Mobile-first design principles used

- Fluid typography via `clamp()` (Tailwind `text-display-*` classes)
- All tap targets ≥ 44px (buttons default to `h-12` — 48px)
- 16px input font-size to prevent iOS focus zoom
- Native `<select>` picker for best mobile UX
- Sticky bottom-mobile CTA bar (Call / Get Free Quote)
- Horizontal snap-scroll testimonials carousel (native, no JS lib)
- Horizontal scroll filter chips on mobile, flex-wrap on desktop
- Full-drawer mobile nav (Radix Sheet) with tap-friendly links
- Priority-loaded hero image with mobile-first gradient (top→bottom on mobile, left→right on desktop)
- Respects `prefers-reduced-motion`
- Never disables pinch-zoom (a11y)

## Project layout

```
app/
  (marketing)/           # public marketing pages (share Header/Footer/MobileCTA)
    page.tsx             # homepage
    services/            # /services + /services/[slug]
    portfolio/           # /portfolio + /portfolio/[slug]
    about/               # /about
    contact/             # /contact
    blog/                # /blog + /blog/[slug]
  studio/[[...tool]]/    # embedded Sanity Studio at /studio
  api/revalidate/        # Sanity webhook → next revalidateTag
  layout.tsx             # root, fonts, metadata
  sitemap.ts, robots.ts, manifest.ts
components/
  layout/                # Header, Footer, MobileNav, MobileCTABar, Logo
  sections/              # Hero, ServicesGrid, PortfolioHighlights, etc.
  forms/                 # QuoteForm, ConsultationForm, ContactTabs
  portfolio/             # BeforeAfterSlider
  ui/                    # Button, Input, Textarea, Select, Sheet, Dialog, etc.
  seo/                   # JsonLd, PortableTextRenderer
lib/
  sanity/                # client, queries, image, fetch, types, env
  actions/               # server actions (submit-quote, submit-consultation)
  validators.ts          # Zod form schemas
  utils.ts               # cn(), formatPhone(), telHref(), absoluteUrl()
sanity/
  schemas/               # documents/ + objects/
  structure.ts           # Studio desk structure
sanity.config.ts         # Sanity Studio config
sanity.cli.ts            # Sanity CLI config
```

## Local setup

### 1. Install

```bash
npm install
```

### 2. Create a Sanity project

```bash
npx sanity@latest init --env=.env.local
```

This creates a project ID and populates `NEXT_PUBLIC_SANITY_PROJECT_ID`. Choose the
`production` dataset when prompted, and skip the template (schemas already exist in `sanity/`).

Or manually — create a project at [sanity.io/manage](https://www.sanity.io/manage), then
copy `.env.local.example` → `.env.local` and fill in:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=<create in Sanity Manage → API → Tokens (Editor role)>
SANITY_REVALIDATE_SECRET=<generate any random string>
RESEND_API_KEY=<from resend.com>
LEAD_NOTIFY_EMAIL=info@thefinishingtouchhouston.com
LEAD_FROM_EMAIL=leads@thefinishingtouchhouston.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Add CORS origins in Sanity Manage

```bash
npx sanity cors add http://localhost:3000 --credentials
```

### 4. Run

```bash
npm run dev
```

- Site → http://localhost:3000
- Studio → http://localhost:3000/studio

### 5. Seed initial content

Run the seed script to populate Sanity with demo content — Site Settings, 8 Services,
4 Portfolio Projects, and 4 Testimonials (all with images uploaded from Unsplash):

```bash
npm run seed
```

Skip image uploads (faster, but docs will be missing hero/cover images):

```bash
npm run seed:no-images
```

The script is idempotent — every doc uses a fixed `_id`, so re-running updates existing
docs instead of creating duplicates. Safe to run multiple times as you tweak seed data.

Requires **Node 20.6+** (for `--env-file` support). If you're on older Node, run:

```bash
export $(grep -v '^#' .env.local | xargs) && node scripts/seed.mjs
```

After seeding, open Studio at http://localhost:3000/studio to review and replace
the demo content with real business info and project photos.

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init && git add . && git commit -m "Initial commit"
gh repo create tft-construction --private --source=. --push
```

### 2. Import in Vercel

- New Project → import the repo
- Framework preset: Next.js (auto-detected)
- Add all env vars from `.env.local` to Production + Preview environments
- Set `NEXT_PUBLIC_SITE_URL` to your production domain

### 3. Add custom domain

- Vercel → Settings → Domains → add `thefinishingtouchhouston.com`
- Point DNS per Vercel's instructions

### 4. Configure Sanity webhook (on-demand revalidation)

Sanity Manage → API → Webhooks → Create:

- **URL:** `https://YOUR_DOMAIN/api/revalidate`
- **Dataset:** `production`
- **Trigger on:** Create · Update · Delete
- **Filter:** `_type in ["service","project","testimonial","siteSettings","post"]`
- **Projection:**
  ```
  { "_type": _type, "slug": slug }
  ```
- **Secret:** same value as `SANITY_REVALIDATE_SECRET`

### 5. Add production CORS in Sanity

```bash
npx sanity cors add https://thefinishingtouchhouston.com --credentials
```

## Content migration from Square

For each Square service page, create a matching Sanity `service` doc with the **same slug**
so old URLs resolve. If any URLs differ, add redirects in `next.config.ts`:

```ts
async redirects() {
  return [
    { source: '/old-slug', destination: '/services/new-slug', permanent: true },
  ]
}
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server (site + embedded Studio) |
| `npm run build` | Production build |
| `npm run start` | Run built app |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check with no emit |
| `npm run sanity:deploy` | Deploy the Studio to Sanity's hosted URL (optional) |
| `npm run seed` | Populate Sanity with demo content + uploaded images |
| `npm run seed:no-images` | Same as above but skip image uploads |

## Notes

- The Studio route `/studio` is excluded from `robots.txt`.
- All content pages use `revalidate = 300` (ISR fallback) + tag-based on-demand revalidation.
- Forms save to a `lead` doc in Sanity and email a notification via Resend.
- All images use `next/image` with `remotePatterns` allow-listing `cdn.sanity.io` only.
