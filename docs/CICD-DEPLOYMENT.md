# CI/CD & Free-Tier Resilient Deployment Guide

## 1. Architecture & Free-Tier Fallbacks

| Layer | Primary (Free Tier) | Automatic Fallback (Free Tier) |
|---|---|---|
| **Hosting / Compute** | Vercel Hobby (Next.js App Router) | Cloudflare Workers via `@opennextjs/cloudflare` (`npm run cf:deploy`) |
| **Database** | Neon Serverless Postgres (`DATABASE_URL`) | Embedded PGlite (`.data/pglite`) when `DATABASE_URL` is unset |
| **Media / Object Storage** | Cloudflare R2 (`STORAGE_DRIVER=r2`, 10GB free, zero egress) | Local filesystem (`STORAGE_DRIVER=local`) + bundled `/public/projects/` |
| **CI/CD & Keep-Alive** | GitHub Actions (`ci-cd.yml` + `keep-alive.yml`) | Vercel daily Cron (`/api/cron/keep-alive`) |

## 2. Live Real-Time Admin Sync (Zero Redeploy Needed)

Every write from `/admin` (Hero, About, Experience, Skills, Projects, Services, Blog, Resume, Settings):
1. Persists directly to Postgres (Neon or PGlite).
2. Calls `revalidateSiteSurfaces()` (`src/lib/cms-revalidate.ts`) to bust Next.js server caches across `/`, `/projects`, `/portfolio/[slug]`, `/services`, `/blog`, `/sitemap.xml`, and API routes.
3. Public pages & APIs (`/api/projects`, `/api/content/home`) use `force-dynamic` + `Cache-Control: no-store`.
4. Broadcasts a `BroadcastChannel("zaincodes-cms")` + `localStorage` event (`CmsLiveSync` in `src/components/CmsLiveSync.tsx`) so open portfolio tabs refresh immediately.

## 3. GitHub Secrets & Variables Setup

In **GitHub Repository → Settings → Secrets and variables → Actions**:

### Primary Deploy (Vercel)
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### Fallback Deploy (Cloudflare Workers)
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

### App & Database Secrets
- `DATABASE_URL` (Neon Postgres connection string)
- `AUTH_SECRET` (32+ char random string)
- `CRON_SECRET` (optional bearer token for `/api/cron/keep-alive`)

### Repository Variables
- `SITE_URL` (e.g. `https://zaincodes.vercel.app`)
- `FALLBACK_SITE_URL` (optional Cloudflare Workers URL)
