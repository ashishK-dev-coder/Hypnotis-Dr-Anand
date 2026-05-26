# Dr. Anand Hypnosis Workshop — Landing Page

Production landing page for **Dr. Anand Kharat** (Healing Light Hub). Modular Next.js sections, **MySQL** content + leads, **Cloudinary** assets with per-client folders and tags.

No visual editor — content lives in the database (seeded from `src/content/landing.defaults.ts`).

## Stack

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- Prisma + MySQL
- Cloudinary (multi-client folder layout)
- Zod (booking validation)

## Change YouTube videos & testimonial text

Edit **`src/content/youtube-videos.ts`** only:

- Teaser video URL + start time  
- Each testimonial card: **url**, **title**, **description**  
- Section eyebrow + heading  

Paste normal YouTube links or video IDs. No re-seed needed.

## Project structure

```text
src/
  content/
    youtube-videos.ts  # ← All YouTube links
  app/                 # Routes (page, booking API)
  components/
    layout/            # Announcement bar, footer
    sections/          # One component per landing section
    ui/                # Booking form, YouTube embed
  config/site.ts       # CLIENT_SLUG, Cloudinary paths
  content/             # Default copy (seed + fallback)
  lib/
    cloudinary/        # Upload + URL builder
    db/                # Prisma client
    page/              # Load + resolve images from DB
prisma/schema.prisma   # clients, landing_pages, media_assets, leads
public/images/         # Local images until moved to Cloudinary
```

## Deploy on Vercel (demo, no database)

No MySQL needed. Leave `DATABASE_URL` unset. See **[docs/VERCEL.md](docs/VERCEL.md)**.

## Quick start

```bash
cp .env.example .env
# Set DATABASE_URL, CLOUDINARY_*, CLIENT_SLUG

npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without `DATABASE_URL`, the site still renders using `landing.defaults.ts`. Bookings return a message but are not stored.

## Environment variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | MySQL connection string |
| `CLIENT_SLUG` | `dr-anand-hypnosis` — Cloudinary folder + DB client row |
| `APP_ENV` | `production` or `staging` — first segment of Cloudinary path |
| `CLOUDINARY_*` | Image delivery and uploads |

## Cloudinary layout

Assets upload to:

```text
{APP_ENV}/{CLIENT_SLUG}/landing-page/{assetKey}
```

Tags on every upload:

- `client:dr-anand-hypnosis`
- `env:production`
- `type:landing-page`
- `asset:{assetKey}`

Store **`public_id`** in `media_assets`, not full URLs. The app builds optimized URLs via `src/lib/cloudinary/url.ts`.

Example `assetKey` values: `trainer-photo`, `gallery-workshop-1`, `feature-image`.

## Database

| Table | Role |
|-------|------|
| `clients` | One row per brand/client |
| `landing_pages` | JSON content for all sections |
| `page_layout` | Section order and visibility |
| `media_assets` | Cloudinary `public_id` per asset key |
| `leads` | Booking form submissions |

Update copy: edit `landing_pages.content` JSON in MySQL or re-run seed after changing defaults.

## Hostinger deployment

1. Create MySQL database in hPanel.
2. Set env vars on the Node.js app.
3. `npm install && npm run build`
4. `npm run db:push && npm run db:seed` (once)
5. Start with PM2: `pm2 start npm --name dr-anand-hypnosis -- start`

## Adding another client later

1. New `CLIENT_SLUG` in env (separate deploy or multi-tenant routing).
2. Seed a new `clients` row + `landing_pages` content.
3. Cloudinary folder automatically isolates under `{env}/{slug}/`.
