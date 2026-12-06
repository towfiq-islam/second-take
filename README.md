# Second Take

An editorial film review website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS**.

## Features

- **Figma-faithful Desktop & Mobile UI:** Warm editorial palette (`#f7f4ed` / `#fffcf6` / `#a33c32`) set in **Instrument Serif** and **Geist**.
- **CMS-Driven Page Builder:** Pages (`home`, `films`) are composed in Sanity Studio from reusable blocks (`featuredEditorialBlock`, `filmDirectoryBlock`), supporting **Paginated Ticket Grid Cards**, **Auto-Looping Slider Cards**, and **Editorial List Directory**.
- **Interactive Controls:** URL-synced **Genre**, **Release year**, and **Sort** filters, 18-film pagination (`1–6 of 18`), hover-pausing auto-looping slider reel, fractional star ratings (`Unrated` fallback), and **Show spoilers / Hide spoilers** toggles on reviews.
- **Live Sanity CMS & Studio:** Embedded Sanity Studio at `/studio`, live always-fresh GROQ fetching (`force-dynamic` + `POST /api/revalidate`), and an idempotent seed script (`18` films, `15` scored reviews, `4` critics, `5` genres).

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, Lucide React
- **CMS:** Sanity v6, `next-sanity`, GROQ, `@sanity/image-url`, `@portabletext/react`

## Run Locally

```bash
npm install
npm run dev
```

Open **`http://localhost:3000`** — public Sanity config (`sanity/env.ts`) is already wired to the seeded dataset, so the site runs out of the box without `.env` setup.

### Key Routes

- `/` — Homepage (**Editor’s Pick** + paginated **Discover films** ticket grid; also supports `/?view=slider` and `/?view=list`)
- `/films` — Auto-looping film reel + full editorial list directory
- `/films/[slug]` — Film detail page with criterion scores (**Story**, **Performances**, **Visuals**) & spoiler toggle
- `/studio` — Embedded Sanity Studio for live content & block editing

## Environment Variables (Secrets Only)

Only sensitive server-only secrets belong in `.env.local` (see `.env.example`):

```env
SANITY_API_WRITE_TOKEN=     # Required only to run `npm run seed`
SANITY_API_READ_TOKEN=      # Optional (private Sanity datasets only)
SANITY_REVALIDATE_SECRET=   # Optional (validates POST /api/revalidate webhooks)
```

## Scripts

```bash
npm run dev        # Start local dev server & Sanity Studio
npm run seed       # Upload stills & seed sample content into Sanity
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript strict check
npm run build      # Create production build
npm run start      # Run production server
```

## Deploy to Vercel

1. Import the repo in **Vercel** (`vercel.json` pins the **Next.js** framework preset).
2. *(Optional)* Add `SANITY_REVALIDATE_SECRET` in Vercel Environment Variables and point a Sanity webhook to `https://<your-domain>/api/revalidate`.
3. Add your Vercel URL to Sanity Manage → **API → CORS origins** (with **Allow credentials** checked) so `/studio` works in production.
