# Ghrghar Group: Implementation Plan

**Companion doc:** [WEBSITE-BRIEF.md](WEBSITE-BRIEF.md) (design system, sitemap, page sections, content)
**Stack:** Next.js (App Router, TypeScript) · Tailwind CSS · GSAP (+ ScrollTrigger) · Sanity CMS · Vercel
**Approach:** build the system first (tokens → primitives → shell), then pages in order of business value, then motion, SEO and QA. Every phase ends with something reviewable on a Vercel preview URL.

---

## Phase overview

| #   | Phase                                    | Output                                                     | Depends on |
| --- | ---------------------------------------- | ---------------------------------------------------------- | ---------- |
| 0   | Prerequisites                            | Answers + assets from the client                           | —          |
| 1   | Scaffolding                              | Repo, tooling, i18n routing, deploy pipeline               | 0 (partly) |
| 2   | Design tokens & primitives               | Tailwind theme, fonts, base components, `/styleguide` page | 1          |
| 3   | Layout shell                             | Topbar with live clocks, nav, mobile menu, footer          | 2          |
| 4   | CMS & content migration                  | Sanity schemas, Studio, seeded content + images            | 1          |
| 5   | Home page                                | All 11 home sections (static motion)                       | 2, 3, 4    |
| 6   | Industries & companies                   | `/industries`, 9 industry pages, 18 company pages, filters | 4, 5       |
| 7   | About, Leadership, Sustainability        | 3 pages                                                    | 4, 5       |
| 8   | Global Presence & Partners               | 2 new pages + enquiry form                                 | 6, 9       |
| 9   | Newsroom, Careers, Contact & forms       | News, jobs, forms, email, CV storage                       | 4          |
| 10  | Motion pass                              | GSAP hero, reveals, counters, reduced motion               | 5–9        |
| 11  | SEO, analytics, redirects                | Metadata, JSON-LD, sitemap, redirects from Framer URLs     | 5–9        |
| 12  | QA: accessibility, performance, browsers | Audit fixes                                                | 10, 11     |
| 13  | Launch                                   | DNS cutover from Framer, monitoring                        | 12         |

Phases 4 and 2–3 can run in parallel. Phases 6, 7 and 9 can run in parallel once the home page has set the patterns.

---

## Phase 0: Prerequisites (client)

- [ ] Vector logo (SVG): mono black, mono white, icon mark only
- [ ] Chairman name, title, bio; board bios (short)
- [ ] Town/region of Château De Bouillon, France
- [ ] Real stats (companies, countries, years, employees, jobs created, waste reduction, innovations)
- [ ] About-page timeline milestones
- [ ] Missing HQs (Automotive, General Trading, Steel Fabrication); Logistics description
- [ ] Inboxes for contact, partner/investor enquiries, CVs
- [ ] Newsletter provider
- [ ] Access: domain DNS (currently pointing to Framer), Google Search Console, existing analytics

Nothing below is blocked by these: use placeholders marked `TODO(client)` and track them in one list.

---

## Phase 1: Scaffolding

**Tasks**

1. `create-next-app` with TypeScript, App Router, Tailwind, ESLint; add Prettier, `prettier-plugin-tailwindcss`.
2. Folder structure:
   ```
   /app/[locale]/(site)/...        pages
   /app/[locale]/layout.tsx        html lang/dir, fonts, shell
   /app/studio/[[...tool]]         embedded Sanity Studio
   /components/ui                  primitives (Button, Tag, Container, Grid…)
   /components/sections            page sections (Hero, ListRows, ValueBlocks…)
   /components/layout              Topbar, Nav, Footer, MobileMenu
   /lib/sanity                     client, queries (GROQ), image builder, types
   /lib/motion                     GSAP setup, shared animations, reduced-motion helper
   /messages/en.json               UI strings (next-intl)
   /public/brand                   logo SVGs, favicons, OG image
   /sanity                         schemas
   /scripts                        content migration
   ```
3. i18n: `next-intl` with `[locale]` segment, `en` only, `ar` registered but disabled. `<html lang dir>` from locale. Lint rule or review checklist: **logical CSS properties only** (`ps-`, `me-`, `start-`, `text-start`), no `left`/`right`.
4. Environment and secrets: `.env.example` (Sanity project ID, dataset, API token, Resend key, Turnstile keys); real values only in Vercel.
5. Git repo + Vercel project; preview deploy per branch.
6. Base `README` with run commands.

**Done when:** an empty `/en` page deploys to a Vercel preview, lint and typecheck pass in CI.

---

## Phase 2: Design tokens & primitives

**Tasks**

1. Tailwind theme from the brief (§3.1–3.3):
   - Colours: `ink`, `ink-soft`, `forest`, `paper`, `cream`, `sand`, `stone`, `line`, `overlay`, `glass`.
   - Fluid type scale with `clamp()`: `display-xl/lg/md`, `h3`, `body-lg`, `body`, `label`.
   - Spacing scale, `rounded-[2px]` as default radius, container widths, 12-col grid.
2. Fonts via `next/font`: Inter (variable, with the optical-size axis for display), Google Sans or Inter fallback for labels. `font-display: swap`, subset Latin (+ Arabic slot later).
3. Primitives: `Container`, `Grid`, `Section` (background variants paper/cream/forest/ink), `Eyebrow`, `Heading` (display sizes, always uppercase), `Text`, `Button` (primary/secondary/text-link with `↗`), `Tag`, `Divider`, `ArrowLink`, `Img` (next/image + overlay option), `Icon` (only functional icons).
4. `/styleguide` route (non-indexed) showing every token and primitive.

**Done when:** the styleguide matches the brief and is reviewed and signed off.

---

## Phase 3: Layout shell

**Tasks**

1. **Topbar** (Varsity style): left = date + live clocks (`Intl.DateTimeFormat` with time zones `Asia/Dubai`, `Africa/Tripoli`, `Africa/Cairo`, `Europe/London`, `Europe/Paris`), updating each minute on the client and rendered without hydration mismatch (render the time after mount, reserve its width). Centre = mono logo. Right = `Contact` button + menu toggle. Clocks scale with width: Dubai only below 1024px, + Tripoli and Cairo from 1024px, + date (moved beside Contact) from 1280px, all five cities from 1536px.
2. **Navigation**: desktop inline links; full-screen overlay menu on mobile (and optionally desktop, as Varsity does) with large uppercase links, socials and HQ address. Focus trap, `Esc` to close.
3. Hide-on-scroll-down / show-on-scroll-up behaviour.
4. **Footer**: nav columns, socials (LinkedIn, Instagram, Facebook), HQ address, legal row, Partners & Investors link.
5. Skip-to-content link, page `<main>` landmark.

**Done when:** shell is keyboard- and screen-reader navigable and the clocks show correct times for every city.

---

## Phase 4: CMS & content migration

**Sanity schemas**

| Document       | Key fields                                                                                                                             |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `siteSettings` | logo, HQ address, map link, socials, clock cities, newsletter text, default SEO                                                        |
| `industry`     | name, slug, order, intro, capabilities[], expertise, partnerships, services[], heroImage, gallery[], seo                               |
| `company`      | name, slug, industry (ref), country (ref), hqCity, description, website, phone, email, socials[], heroImage, gallery[], logo, featured |
| `country`      | name, slug, cities[], timezone, mapCoordinates, isHQ                                                                                   |
| `person`       | name, title, role group (chairman/board), portrait, bio, pressLinks[], order                                                           |
| `value`        | title, statement, background variant, order (used for mission, vision, values, sustainability pillars)                                 |
| `stat`         | value, suffix, label, caption, page placement                                                                                          |
| `article`      | title, slug, type (Press/Partnership/Announcement), date, source name + URL, coverImage, body (Portable Text), related[]               |
| `job`          | title, slug, company (ref), country (ref), type, description, active                                                                   |
| `page`         | singletons for About, Sustainability, Partners, Careers, Contact intro copy                                                            |

Every image field has `alt` (required) and `isStock` (boolean).

**Migration**

1. Script `scripts/migrate.ts` reads a hand-checked `content/seed.json` (built from the current site: 9 industries, 18 companies with contact details, 4 board members + chairman, 3 articles, values, sustainability pillars) and uploads images from `assets/source/` (already downloaded, see brief Appendix B) to Sanity.
2. Apply the content fixes from brief §6.3 during migration, flagged `TODO(client)` where an answer is needed.
3. Studio embedded at `/studio`, with desk structure grouped as Portfolio / People / News / Careers / Settings; editor roles for the client's team.
4. Preview / draft mode in Next.js so editors see unpublished changes.
5. On-demand revalidation via a Sanity webhook (pages update within seconds of publishing).

**Done when:** all current content is in Sanity, editable, and appears on preview pages.

---

## Phase 5: Home page

Build in section order (brief §5.1). Static first; motion comes in phase 10.

| Step | Section              | Notes                                                                                                                                               |
| ---- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 5.1  | Hero                 | Full-bleed image (`home-hero-*`), 3×2 `glass` grid overlay, keyword layer (static positions for now), headline, two CTAs. LCP image with `priority` |
| 5.2  | Who we are           | Split text + 4 stats from Sanity                                                                                                                    |
| 5.3  | Industries list      | `ListRow` component (built here, reused in phases 6, 8, 9): name, company count, countries, `↗`, hover fill                                         |
| 5.4  | Values               | `ValueBlocks` component: stacked full-width blocks, variant colours                                                                                 |
| 5.5  | Chairman             | Forest split: portrait + quote                                                                                                                      |
| 5.6  | Global presence      | Outline SVG map + country rows (`home-world-map.svg` cleaned or a new simplified map)                                                               |
| 5.7  | Partners CTA         | `ImageCard` (wide)                                                                                                                                  |
| 5.8  | Newsroom             | `ImageCard` 3-up, latest 3 articles                                                                                                                 |
| 5.9  | Careers + newsletter | `NewsletterCard`; signup wired in phase 9                                                                                                           |

**Done when:** home matches the brief on mobile, tablet and desktop, with content from Sanity.

---

## Phase 6: Industries & companies

1. `/industries`: title, By industry / All companies toggle, `FilterBar` (Industry, Country) with URL state (`?industry=real-estate&country=libya`) so filtered views are shareable; result count; empty state. Filtering is client-side over a list fetched at build time (18 rows, no API needed).
2. `/industries/[industry]` (9): hero, companies list, capabilities, three columns, gallery, next-industry pager. `generateStaticParams`.
3. `/companies/[company]` (18): hero, facts panel (only fields with values), description, gallery, website CTA, more from this industry, Partners CTA.
4. Keep current slugs; redirect `ghrghar-readymix-copy` → `general-trading`.

**Done when:** every company is reachable from the list, industry page and country filter, and every filter combination works by keyboard.

---

## Phase 7: About, Leadership, Sustainability

1. **About**: hero, story, timeline (horizontal scroll on desktop, vertical on mobile), mission/vision blocks, values blocks, stats, CTAs.
2. **Leadership**: hero, chairman feature, board `PortraitCard` grid (B&W → colour on hover), bio side panel (accessible dialog), press links.
3. **Sustainability**: hero, five pillar blocks that expand to show their points (accordion, accessible), impact stats, closing statement.

**Done when:** all three pages are CMS-driven and reviewed against the brief.

---

## Phase 8: Global Presence & Partners

1. **Global Presence**: map with markers from `country.mapCoordinates`, per-country rows (cities, linked companies, live local time), HQ card.
2. **Partners & Investors**: hero, why-partner, partnership types, case (Alkorayef/Aisco), enquiry form (uses the phase 9 form system, with its own recipient).

**Done when:** both pages are live and the enquiry reaches the right inbox.

---

## Phase 9: Newsroom, Careers, Contact & forms

1. **Newsroom**: `/news` with featured item, type filter, card grid; `/news/[slug]` with Portable Text body, source link, related items. Redirect `/blogs/*` → `/news/*`.
2. **Careers**: CEO letter, roles list (filterable), `/careers/[slug]` job pages, general application form, empty state.
3. **Contact**: form with enquiry type routing, HQ info, offices list.
4. **Form system** (shared):
   - Server actions with `zod` validation; Cloudflare Turnstile; honeypot field.
   - Email via Resend to a recipient chosen by form type (contact / partners / careers), plus an auto-reply.
   - CV upload: PDF only, max 5 MB, stored privately (Sanity private asset or S3 with signed URLs), deleted after a retention period that matches the privacy policy.
   - Newsletter: provider API (to be chosen), double opt-in.
5. Update the privacy policy for CVs, newsletter and analytics (UAE PDPL, UK GDPR, EU GDPR).

**Done when:** each form submits end-to-end on preview, with success and error states and spam protection.

---

## Phase 10: Motion pass (GSAP)

1. Register GSAP + ScrollTrigger once in `/lib/motion`, load it lazily, wrap all motion in `gsap.matchMedia()` with a `prefers-reduced-motion` branch.
2. Hero: drifting keywords across grid cells (Varsity), headline line reveal on load.
3. Section headlines: masked line slide-up on enter.
4. List rows and cards: staggered fade/slide-in; arrow nudge on hover (CSS).
5. Stats: count-up once on view.
6. Images: scale 1.08 → 1 reveal.
7. Clean up on route change (`useGSAP` / context revert) to avoid leaks with the App Router.

**Done when:** motion is smooth at 60fps on a mid-range phone, and the site is fully usable with reduced motion.

---

## Phase 11: SEO, analytics, redirects

1. `generateMetadata` per page from Sanity SEO fields; OG images (static brand image + per-article cover).
2. JSON-LD: `Organization` (Ghrghar Group, HQ address, socials, `subOrganization` for each company), `Article` for news, `JobPosting` for roles, `BreadcrumbList`.
3. `sitemap.xml`, `robots.txt`, canonical URLs; `hreflang` set up but only `en` emitted.
4. Redirect map from every current Framer URL (crawl the live site before cutover).
5. Analytics (privacy-friendly, e.g. Plausible or GA4 with consent), Search Console.

**Done when:** no 404s from the old URLs, valid structured data in Google's Rich Results test.

---

## Phase 12: QA

- **Accessibility:** WCAG 2.1 AA: contrast (especially text on photos), focus states, keyboard paths through filters/menus/dialogs, alt text, form labels and errors, landmarks. Automated (axe) + manual screen-reader pass.
- **Performance:** Lighthouse mobile ≥ 90 on Home, Industries, a company page and an article; LCP < 2.5s; CLS < 0.1 (watch the clocks and hero words).
- **Browsers/devices:** latest Chrome, Safari (macOS + iOS), Firefox, Edge; 360px to 1920px wide.
- **Content:** every `TODO(client)` resolved or consciously deferred; proofreading pass.
- **RTL smoke test:** temporarily enable `ar` with `dir="rtl"` on a staging branch to confirm layouts mirror correctly (no Arabic content needed).

---

## Phase 13: Launch

1. Client sign-off on staging.
2. Lower DNS TTL a day ahead; point the domain to Vercel; keep the Framer site available until verified.
3. Verify redirects, forms, emails, Studio access, analytics, Search Console sitemap submission.
4. Hand-over: Studio guide for editors (how to add news, jobs, companies), and a short README for developers.
5. Two-week hypercare: monitor errors (Vercel/Sentry), form deliverability and Core Web Vitals.

---

## After launch (not in scope)

- Arabic (RTL) version: translate content in Sanity, enable `ar`, add the Arabic font pairing.
- Investor relations section if the group moves toward listing (reports, announcements).
- Replace stock photography after a group photo shoot.
