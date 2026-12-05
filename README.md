# Second Take

An editorial film review website built for the **LemonHive Full Stack Developer (Frontend-Focused)** technical assessment. Powered by **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Sanity CMS** with reusable page-builder blocks.

---

## 1. Project Overview

**Second Take** translates the reference desktop (`1440px`) and mobile (`390px`) Figma designs into a warm, print-inspired film criticism experience:

- **Warm editorial palette & typography:** Parchment (`#f7f4ed`), cream paper (`#fffcf6`), sand mats (`#efeae0`), espresso ink (`#24211f`), stone borders (`#c9beb0`), and cinema crimson (`#a33c32`), set in **Instrument Serif** and **Geist**.
- **CMS-driven Page Builder:** Pages (`home`, `films`) are composed in Sanity Studio from reusable blocks (`featuredEditorialBlock`, `filmDirectoryBlock`), allowing editors to reorder sections or switch directory presentation between **Paginated Ticket Grid Cards**, **Auto-Looping Slider Cards**, and **Editorial List Directory** without touching code.
- **Structured film criticism:** Each film dynamically aggregates published critic reviews across three criterion dimensions (**Story**, **Performances**, **Visuals**), displays precision fractional star ratings (or **Unrated** when no scored reviews exist), and supports spoiler-protected analysis behind an accessible **Show spoilers / Hide spoilers** toggle.

---

## 2. Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components by default) |
| UI & Language | React 19, TypeScript (strict mode + `noUncheckedIndexedAccess`) |
| Styling & Icons | Tailwind CSS v4, Lucide React, `next/font/google` (`Instrument Serif`, `Geist`) |
| Headless CMS | Sanity v6, Embedded Sanity Studio (`/studio`), `next-sanity`, GROQ, `@sanity/image-url`, `@portabletext/react` |
| Deployment | Vercel + Sanity Hosted Content Lake |

---

## 3. Implemented Features

- **Shared Masthead:** Responsive sticky header (`72px` desktop / `64px` mobile) managed via Sanity `siteSettings`.
- **Featured Editorial Split Block:** 12-column desktop split / mobile vertical stack with `EDITOR’S PICK` kicker, `16:10` framed still, metadata (`Year · Genre · Runtime`), fractional star rating, synopsis, and `Read reviews` CTA.
- **Reusable Discover Films Directory Block (All 3 Figma Layouts):**
  - **Grid Cards:** Chamfered 8px cinema ticket-stub cards (crimson featured highlight + cream bordered cards with perforation dots) and pagination (`Showing 1–6 of 18 films`).
  - **Auto-Looping Slider Cards:** Smooth auto-looping horizontal reel (`Hover to pause` on desktop / `Use arrows to step` on mobile) with Prev/Next controls, pill slide indicators, and `prefers-reduced-motion` support.
  - **Editorial List Directory:** Compact rows with framed stills, responsive typography (`Instrument Serif` on desktop, `Geist Medium` on mobile), and fractional stars or `Unrated`.
- **Interactive Filtering & Sorting:** Genre, Release Year, and Sort (`Highest rated`, `Newest first`, `Oldest first`, `Title A–Z`) controls synced with URL search parameters for shareable views.
- **Movie Detail Page (`/films/[slug]`):** `Back to films` link, framed `16:10` still, Reviews panel with aggregate star score and scored review count, critic review articles with **Story / Performances / Visuals** fractional ratings, Portable Text body, and interactive **Show spoilers / Hide spoilers** toggle.
- **Embedded Sanity Studio (`/studio`):** Full CMS authoring interface with custom desk structure.
- **Live CMS Revalidation (`/api/revalidate`):** Webhook route supporting `revalidateTag` and `revalidatePath` so published Sanity edits update the website immediately (with `60s` ISR fallback).
- **Repeatable Seed Script (`npm run seed`):** Uploads 18 film stills to Sanity Assets and creates/updates 5 genres, 4 critics, 18 films, 15 scored reviews (leaving 3 films unrated to demonstrate the `Unrated` state), `siteSettings`, and `home` / `films` CMS pages.

---

## 4. Project Structure

```text
.
├── sanity/
│   ├── env.ts                              # Sanity project/dataset/API version config
│   ├── structure.ts                        # Custom Sanity Studio desk structure
│   └── schemas/
│       ├── index.ts
│       ├── movie.ts                        # Film schema
│       ├── review.ts                       # Criterion-scored review + spoilers schema
│       ├── author.ts                       # Film critic schema
│       ├── genre.ts                        # Genre taxonomy schema
│       ├── page.ts                         # Dynamic Page Builder schema
│       ├── siteSettings.ts                 # Global masthead & metadata singleton
│       └── blocks/
│           ├── featuredEditorialBlock.ts   # Reusable Editor's Pick block
│           └── filmDirectoryBlock.ts       # Reusable Grid / Slider / List directory block
├── scripts/
│   └── seed-sanity.ts                      # Idempotent Sanity seed & image asset uploader
├── src/
│   ├── app/
│   │   ├── layout.tsx                      # Google Fonts (Instrument Serif, Geist) & SEO metadata
│   │   ├── globals.css                     # Design tokens & chamfered ticket clip paths
│   │   ├── page.tsx                        # CMS-driven Homepage (/)
│   │   ├── loading.tsx / not-found.tsx
│   │   ├── films/
│   │   │   ├── page.tsx                    # CMS-driven Films page (/films)
│   │   │   └── [slug]/
│   │   │       ├── page.tsx                # Movie Detail & Reviews page
│   │   │       └── not-found.tsx
│   │   ├── studio/[[...tool]]/             # Embedded Sanity Studio (/studio)
│   │   └── api/revalidate/route.ts         # Sanity webhook on-demand revalidation
│   ├── components/
│   │   ├── blocks/                         # BlockRenderer, FeaturedEditorialBlock, FilmDirectoryBlock
│   │   ├── layout/                         # Masthead, Container
│   │   ├── movies/                         # FilmTicketCard, FilmListRow, FilmPagination, FilmSliderReel
│   │   ├── reviews/                        # ReviewsPanel, ReviewArticle, SpoilerToggle
│   │   └── shared/                         # StarRating, FramedImage, FilterSelect, EmptyState
│   ├── lib/sanity/                         # client.ts, image.ts, queries.ts, fetchers.ts
│   ├── types/cms.ts                        # Strict TypeScript interfaces
│   └── utils/films.ts                      # Rating math, filtering, sorting, formatting
├── public/images/films/                    # 18 film stills uploaded to Sanity Assets by seed script
├── sanity.config.ts
├── next.config.ts
├── .env.example
└── PROJECT_PLAN.md
```

---

## 5. Installation

```bash
git clone <repository-url>
cd assessment
npm install
```

---

## 6. Environment Variable Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Configure the variables:

| Variable | Required | Visibility | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Public | Your Sanity project ID (e.g. `aaro7da5`) |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Public | Dataset name (default `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No | Public | GROQ API date version (default `2025-01-01`) |
| `NEXT_PUBLIC_SITE_URL` | No | Public | Canonical site URL for Open Graph metadata |
| `SANITY_API_READ_TOKEN` | No | Server-only | Needed only if your Sanity dataset is private |
| `SANITY_API_WRITE_TOKEN` | For seeding | Server-only | Editor/Admin token used only by `npm run seed` |
| `SANITY_REVALIDATE_SECRET` | Recommended | Server-only | Shared secret validating `POST /api/revalidate` webhooks |

> **Security:** Never commit `.env.local` or place write/secret tokens in `NEXT_PUBLIC_*` variables.

---

## 7. Sanity CMS Setup & Sample Content

1. **CORS Origins:** In [Sanity Manage](https://www.sanity.io/manage) → Project → **API → CORS origins**, allow `http://localhost:3000` (and your Vercel domain) with credentials enabled so `/studio` works seamlessly.
2. **Seed Sample Content (18 films, 15 reviews, 4 critics, 5 genres, CMS pages):**
   - Create an **Editor** API token in Sanity Manage → **API → Tokens**, add it as `SANITY_API_WRITE_TOKEN` in `.env.local`, and run:
     ```bash
     npm run seed
     ```
3. **Edit Content Live:** Open `http://localhost:3000/studio` to edit films, publish new reviews, or change the **Home** page's `Discover films` block between **Grid Cards**, **Slider Cards**, and **Editorial List**.
4. **Instant Webhook Revalidation (Optional for Vercel):**
   - In Sanity Manage → **API → Webhooks**, create a webhook pointing to `https://<your-domain>/api/revalidate` on Create/Update/Delete with header `x-sanity-webhook-secret: <SANITY_REVALIDATE_SECRET>`.

---

## 8. Local Development Commands

```bash
# Start Next.js dev server + Sanity Studio (/studio)
npm run dev

# Seed Sanity dataset with sample content
npm run seed

# Lint & TypeScript strict checks
npm run lint
npm run typecheck
```

---

## 9. Production Build Commands

```bash
npm run build
npm run start
```

---

## 10. Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the repository in **Vercel** (framework preset: **Next.js**).
3. Add environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET`
   - `NEXT_PUBLIC_SANITY_API_VERSION`
   - `NEXT_PUBLIC_SITE_URL` (your deployed `https://...vercel.app` URL)
   - `SANITY_REVALIDATE_SECRET` (optional, recommended for instant webhook updates)
4. Add your deployed Vercel URL to Sanity CORS origins (with credentials enabled) so `/studio` works in production.
5. Deploy!
