# Ghrghar Group website

Corporate website for Ghrghar Group (مجموعة غرغار), a diversified holding company headquartered in Dubai with companies in the UAE, Libya, Egypt, the UK and France.

- **Brief** (purpose, design system, sitemap, page sections): [docs/WEBSITE-BRIEF.md](docs/WEBSITE-BRIEF.md)
- **Implementation plan** (phases 0–13): [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md)

## Stack

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · next-intl · GSAP (phase 10) · Sanity (phase 4) · Vercel

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # fill in values as phases need them
npm run dev                  # http://localhost:3000
```

### Windows with Smart App Control

If Smart App Control is on, Windows blocks Next.js's native compiler and Turbopack can't run. Use the webpack scripts instead; they use Next.js's WebAssembly compiler (set up automatically by `postinstall`):

```bash
npm run dev:webpack
npm run build:webpack
```

CI and Vercel are unaffected and use the default Turbopack scripts.

## Scripts

| Script                            | What it does                                                                                                                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                     | Dev server                                                                                                                                     |
| `npm run build` / `npm start`     | Production build / serve it                                                                                                                    |
| `npm run lint`                    | ESLint                                                                                                                                         |
| `npm run lint:rtl`                | Fails on physical direction classes (`ml-`, `left-`, `text-left`…); use logical ones (`ms-`, `start-`, `text-start`) so Arabic RTL works later |
| `npm run typecheck`               | Generates route types, then runs `tsc`                                                                                                         |
| `npm run format` / `format:check` | Prettier (with Tailwind class sorting)                                                                                                         |
| `npm run check`                   | All of the above except build (CI also builds)                                                                                                 |

## Structure

```
app/[locale]/          pages and the root layout (locale is a root param)
components/ui          primitives (Button, Tag, Container…)        phase 2
components/sections    page sections (Hero, ListRows…)             phase 5+
components/layout      Topbar, Nav, Footer                          phase 3
i18n/                  next-intl routing, request config, navigation
messages/              UI strings per locale (en.json)
lib/sanity             Sanity client, GROQ queries                 phase 4
lib/motion             GSAP setup and shared animations            phase 10
sanity/                Sanity schemas                              phase 4
scripts/               checks and content migration
assets/source/         original images pulled from ghrghar.com (used by the phase 4 migration)
public/brand           logo SVGs, favicons, OG image               phase 2
docs/                  brief and plan
proxy.ts               locale routing (Next 16 renamed middleware to proxy)
```

## Internationalisation

English only at launch, with clean URLs (`/about`). Arabic is planned: add `"ar"` to `locales` in `i18n/routing.ts` and create `messages/ar.json`; pages then get `/ar/...` URLs and `dir="rtl"`. Keep using logical CSS properties so layouts mirror without changes.

## Deployment

Vercel, connected to this GitHub repo: every branch gets a preview URL, `main` deploys to production.
