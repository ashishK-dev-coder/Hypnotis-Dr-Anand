# Deploy on Vercel (demo — no database)

The site works **without MySQL** for previews. Content comes from:

- `src/content/landing.defaults.ts`
- `src/content/youtube-videos.ts`
- `public/images/`

## Vercel project settings

1. Import the Git repo or deploy from folder.
2. Framework: **Next.js** (auto-detected).
3. **Environment variables** (optional for demo):

| Variable | Demo deploy |
|----------|-------------|
| `DATABASE_URL` | **Leave empty** |
| `DEMO_MODE` | `true` (optional; same as empty DB) |
| `CLIENT_SLUG` | `dr-anand-hypnosis` |
| `CLOUDINARY_*` | Leave empty — local images in `/public` are used |

4. Deploy. Build runs `prisma generate` (no live DB connection required).

## What works without a database

- Full landing page and all sections
- YouTube videos from `youtube-videos.ts`
- Booking form shows a **success message** (leads are not stored until MySQL is connected)

## What does not work on Vercel demo

- Saving bookings to MySQL
- Cloudinary uploads (use Hostinger + env vars when live)
- Editing content via database (use code files or re-deploy)

## Going live on Hostinger

See root `README.md`. Set `DATABASE_URL`, run `npm run db:push && npm run db:seed`, remove `DEMO_MODE`, deploy on Node.js + PM2.
