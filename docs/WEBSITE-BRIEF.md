# Ghrghar Group: Website Brief

**Status:** Ideation complete, ready for build planning
**Date:** 16 Dec 2026
**Companion doc:** [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)
**Sources:** current site [ghrghar.com](https://ghrghar.com/) (all content, images and colours), and [varsity.vc](https://www.varsity.vc/) (main UI and layout reference)

---

## 1. Purpose: what the site does for the business

Ghrghar Group (مجموعة غرغار) is a family-led, Libyan-owned diversified holding company, headquartered in Dubai, founded in 1992. It runs 18 companies across 9 industries in the UAE, Libya, Egypt, the UK (Scotland) and France.

The website is the group's **credibility layer**. It is not a sales site. It must:

| Goal                                                 | Who it serves                                                                           | What success looks like                                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **1. Show scale and seriousness**                    | Investors, banks, future IPO audience (the CEO has spoken in Forbes about going public) | A visitor understands in 10 seconds: multi-country, multi-industry, established since 1992    |
| **2. Map the portfolio**                             | Partners, suppliers, governments, journalists                                           | Every company is findable by industry and country, with a page and a link out to its own site |
| **3. Open partnership and investment conversations** | Strategic partners (e.g. the Alkorayef agreement), co-investors                         | A dedicated, low-friction enquiry path that reaches the right person                          |
| **4. Build the leadership and family story**         | All audiences, press                                                                    | Chairman and board are visible, quoted and credible                                           |
| **5. Recruit**                                       | Job seekers across 5 countries                                                          | Open roles are listed, and a CV can be submitted in under a minute                            |
| **6. Publish news and press**                        | Press, investors                                                                        | The team can post news and press coverage from a CMS without a developer                      |

**Tone:** quiet confidence. Editorial, restrained, spacious. Large uppercase headlines, lots of air, real photography, almost no decoration. Think "private investment house", not "corporate brochure".

---

## 2. Decisions made in ideation

| Topic                          | Decision                                                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Footprint                      | **5 countries**: UAE (HQ), Libya, Egypt, UK (Scotland), France (Château De Bouillon)                                      |
| Main UI reference              | **varsity.vc**: layout, grid, list rows, cards, spacing, motion                                                           |
| Palette                        | **Keep the current ghrghar.com colours** (off-white, cream, beige, black, deep forest green)                              |
| Logo                           | **Monochrome on screen**: black on light, off-white on dark. Navy is kept for print and official documents only           |
| Stripes / pattern              | **None.** (The "striped black and white" note belonged to a different project)                                            |
| Icons                          | Not part of the brand; use them sparingly (see 4.6)                                                                       |
| Typography                     | **Keep Inter / Google Sans** (current site fonts). The Varsity influence comes from layout and casing, not from a serif   |
| Varsity elements to carry over | **Hero photo with grid lines and drifting words** and the **live topbar clock**                                           |
| Industries and companies       | **Varsity-style list rows**, filterable by **industry** and **country**; each industry and each company gets its own page |
| Leadership                     | **Chairman feature** plus **portrait cards** (not Varsity's checkerboard)                                                 |
| Mission, Vision, Values        | **Stacked full-width blocks** (the Varsity pillar idea) in the site palette                                               |
| New pages                      | Company detail pages, Global Presence, Partners & Investors, **Newsroom** (replaces "Blogs")                              |
| Language                       | **English at launch, Arabic-ready** (RTL can be added later without a rebuild)                                            |
| Stack                          | **Next.js + Tailwind + GSAP**, **Sanity** headless CMS                                                                    |

---

## 3. Design system

### 3.1 Colour (from ghrghar.com)

| Token               | Hex                      | Source on current site                                       | Use                                                                   |
| ------------------- | ------------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------- |
| `ink`               | `#000000`                | Text, dark sections                                          | Primary text, dark section backgrounds, primary buttons               |
| `ink-soft`          | `#0A0A0A`                | Near-black surfaces                                          | Card overlays, footer                                                 |
| `forest`            | `#16231B`                | Main brand dark (283 uses)                                   | Brand colour: topbar CTA, active filters, dark feature blocks, hovers |
| `paper`             | `#FFFEFA`                | Main light surface (305 uses)                                | Default page background                                               |
| `cream`             | `#F9F5EB`                | Body background on inner pages                               | Alternate section background (like Varsity's `#F6F6F6` bands)         |
| `sand`              | `#ECE7D9`                | Beige accent                                                 | Value blocks, tags, subtle fills                                      |
| `stone`             | `#D9DBD7`                | Neutral grey-green                                           | Hairline borders, dividers, disabled states                           |
| `line`              | `rgba(22,35,27,0.2)`     | Derived from forest (Varsity uses the same 20% border trick) | List row dividers, grid lines, card borders                           |
| `overlay`           | `rgba(2,2,3,0.37)`       | Image scrims on current site                                 | Darkening photos under text                                           |
| `glass`             | `rgba(255,255,255,0.16)` | Current site                                                 | Grid lines and chips on top of photos                                 |
| `navy` (print only) | `#012169`                | Logo                                                         | **Not used on screen**                                                |

Rules:

- The site is mostly `paper` and `cream`, with `ink`/`forest` sections for rhythm (Varsity alternates white and light grey bands; we alternate `paper` and `cream`, with one or two dark `forest` moments per page).
- No other accent colours. Colour comes from photography.
- Contrast: body text is `ink` on `paper`/`cream`; on `forest`/`ink`, text is `paper`. Check AA for any text on photos (always over `overlay`).

### 3.2 Typography (current site fonts)

| Role                               | Font                                             | Style                                                                    |
| ---------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------ |
| Display (H1, H2)                   | **Inter Display** (Inter's display optical size) | UPPERCASE, weight 500, tight tracking (−1% to −2%), line-height 0.95–1.0 |
| Headings (H3, H4, list row titles) | Inter Display                                    | UPPERCASE, 500, tracking +2% to +4% (like Varsity's row titles)          |
| Body                               | **Inter**                                        | Sentence case, 400, 16–18px, line-height 1.5                             |
| UI labels, eyebrows, meta, clocks  | **Google Sans**, fallback Inter                  | UPPERCASE, 500, 11–13px, tracking +6% to +8%                             |

Type scale (fluid, `clamp()`):

| Token        | Mobile → Desktop | Use                                            |
| ------------ | ---------------- | ---------------------------------------------- |
| `display-xl` | 44 → 112px       | Hero headline                                  |
| `display-lg` | 36 → 72px        | Section titles ("OUR DIVERSIFIED INDUSTRIES")  |
| `display-md` | 28 → 48px        | Value blocks, page intro titles                |
| `h3`         | 20 → 24px        | List row titles, card titles                   |
| `body-lg`    | 18 → 20px        | Intro paragraphs                               |
| `body`       | 16px             | Default                                        |
| `label`      | 11 → 13px        | Eyebrows ("WHO WE ARE"), tags, filters, clocks |

> **Licensing check:** Google Sans is Google's own typeface and may not be licensed for third-party web use. Confirm what the current Framer site is allowed to use. If it isn't cleared, use Inter for labels too; nothing else changes.
>
> **Arabic-ready:** reserve an Arabic pairing (e.g. IBM Plex Sans Arabic or Noto Kufi Arabic) for when Arabic is added. Arabic has no uppercase, so the uppercase rule becomes a weight/size rule in RTL.

### 3.3 Layout and grid (from Varsity)

- **12-column grid**, max content width 1440px, page gutters 20px (mobile) / 40px (desktop).
- **Visible hairline grid**: Varsity draws thin lines across the hero and between list rows. We use `line` (or `glass` on photos) for the same effect.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160px. Sections are spacious: 96px (mobile) to 160px (desktop) vertical padding.
- **Corner radius: 2px everywhere** (Varsity uses 2px). No pill buttons, no rounded cards.
- **No shadows.** Depth comes from borders, photo and colour contrast.

### 3.4 Core components

| Component                        | Description                                                                                                                                                                      | Varsity origin                                                    |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **Topbar**                       | Left: date + live clocks for group cities. Centre: monochrome logo. Right: `Contact` button (forest fill, paper text) + menu toggle                                              | Varsity topbar (date/time, centred wordmark, lime Contact button) |
| **Hero (grid + drifting words)** | Full-bleed photo, a 3×2 grid of thin `glass` lines over it, keywords drifting across, giant uppercase headline bottom-left                                                       | Varsity hero                                                      |
| **List row**                     | Full-width row with top hairline: title (H3) + small label underneath (industry), description in the right column, country tag, `↗` arrow. Hover: row fills `cream`, arrow moves | Varsity portfolio list                                            |
| **Filter bar**                   | `INDUSTRY ⌄` and `COUNTRY ⌄` dropdowns above the list, plus a result count; active filter in `forest`                                                                            | Varsity "SECTOR ⌄" filter                                         |
| **Value block**                  | Full-width stacked block, large display word (e.g. INTEGRITY) bottom-left, one short line right; alternates `forest`, `sand`, `ink`, `cream`                                     | Varsity pillar blocks                                             |
| **Image card**                   | Photo with `overlay` scrim, label + title at the bottom; used for industries, news, careers CTA                                                                                  | Varsity "Stay close" card and news card                           |
| **Portrait card**                | Tall B&W portrait (colour on hover), name in H3, title in label style                                                                                                            | New (replaces checkerboard)                                       |
| **Stat**                         | Big number (display-lg) + label + one line; counts up on scroll                                                                                                                  | Current site stats, fixed                                         |
| **Buttons**                      | Primary: `forest` fill, paper text, uppercase label, 2px radius. Secondary: 1px `ink` outline. Text link: uppercase label + `↗`                                                  | Varsity buttons                                                   |
| **Newsletter card**              | Image card with centred uppercase headline, inline email field + `SUBSCRIBE`                                                                                                     | Varsity "Stay close to what's next"                               |
| **Footer**                       | Minimal: nav links left (uppercase labels), socials right (LinkedIn, Instagram, Facebook), address, legal row                                                                    | Varsity footer                                                    |

### 3.5 Imagery

- Use the real photography from ghrghar.com (downloaded to `assets/source/`, see Appendix B).
- Treatment: full-bleed, slightly desaturated and warm to sit on `paper`/`cream`; text on photos always over `overlay`.
- Leadership portraits: black-and-white by default for consistency (the source photos have mixed backgrounds), colour on hover.
- Several current images are stock (Pexels/Unsplash: the chess pieces, the tractor, the Porsche). Replace them with the group's own photography over time; mark them in the CMS as `stock: true`.

### 3.6 Icons

Icons are not part of the brand. Use only functional ones (arrow `↗`, chevron `⌄`, close, menu, external link, social logos), as thin 1.5px outlines. No decorative icon grids. This keeps the Varsity-style editorial look.

### 3.7 Motion (GSAP)

| Element        | Behaviour                                                                |
| -------------- | ------------------------------------------------------------------------ |
| Hero words     | Keywords drift slowly across the grid cells, fading in and out (Varsity) |
| Headlines      | Lines slide up from a mask on enter, staggered                           |
| List rows      | Fade/slide in on scroll, staggered; arrow nudges on hover                |
| Stats          | Count up once when visible                                               |
| Images         | Slight scale-down (1.08 → 1) and reveal on scroll                        |
| Topbar         | Hides on scroll down, shows on scroll up                                 |
| Reduced motion | All of the above off; content appears statically                         |

---

## 4. Sitemap

```
/                                Home
/about                           About (story, mission & vision, values, timeline)
/leadership                      Leadership (chairman + board)
/industries                      Industries & Companies (filterable list)
/industries/[industry]           Industry detail (9 pages)
/companies/[company]             Company detail (18 pages)
/global-presence                 Global Presence (countries, offices, companies per country)
/sustainability                  Sustainability & Impact
/partners                        Partners & Investors (enquiry path)
/news                            Newsroom (replaces /blogs)
/news/[slug]                     Article
/careers                         Careers (open roles + CV)
/careers/[slug]                  Job detail (when roles exist)
/contact                         Contact
/privacy-policy                  Privacy Policy
```

Main nav: **About · Leadership · Industries · Global Presence · Sustainability · Newsroom · Careers** + **Contact** button. **Partners & Investors** sits in the footer, in the About page, and as a CTA on Home and company pages.

Redirects: `/blogs` → `/news`, `/blogs/*` → `/news/*`. Keep the existing industry and company slugs (except fixing `ghrghar-readymix-copy` → `general-trading`, with a redirect).

---

## 5. Page-by-page sections

### 5.1 Home

| #   | Section                      | Content                                                                                                                                                                                                                                                                                                                     | Pattern                            |
| --- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 1   | **Topbar**                   | Date · DUBAI 14:34 · TRIPOLI 12:34 · CAIRO 12:34 · EDINBURGH 10:34 · PARIS 11:34 · Logo · Contact                                                                                                                                                                                                                           | Topbar with live clocks            |
| 2   | **Hero**                     | Eyebrow "WE ARE GHRGHAR GROUP". Headline "BUILDING THE FUTURE ON A FOUNDATION OF EXCELLENCE". Drifting words: industries (AGRICULTURE, REAL ESTATE, LOGISTICS…), cities (DUBAI, TRIPOLI, CAIRO, BENGHAZI, EDINBURGH, PARIS…), values (INTEGRITY, EXCELLENCE, TRUST), "SINCE 1992". CTAs: About Ghrghar / Explore Industries | Hero grid + drifting words         |
| 3   | **Who we are**               | Short paragraph + 4 stats: **5** countries · **18** companies · **9** industries · **30+** years (since 1992)                                                                                                                                                                                                               | Split text + stat row              |
| 4   | **Industries & companies**   | "OUR DIVERSIFIED INDUSTRIES": the 9 industries as list rows (name, number of companies, countries, `↗`); link "View all companies"                                                                                                                                                                                          | List rows                          |
| 5   | **Values**                   | MISSION · VISION · INTEGRITY · EXCELLENCE · INNOVATION · ACCOUNTABILITY                                                                                                                                                                                                                                                     | Stacked value blocks               |
| 6   | **Chairman**                 | Portrait + quote "We are deeply grateful for what we've achieved…" + link to Leadership                                                                                                                                                                                                                                     | Feature split, `forest` background |
| 7   | **Global presence**          | Map (outline) + country list with HQ city and number of companies                                                                                                                                                                                                                                                           | Split: map + list rows             |
| 8   | **Partners & investors CTA** | "PARTNER WITH GHRGHAR" + one line + button                                                                                                                                                                                                                                                                                  | Full-width image card              |
| 9   | **Newsroom**                 | Latest 3 items (Forbes ×2, Alkorayef partnership)                                                                                                                                                                                                                                                                           | Image cards, 3-up                  |
| 10  | **Careers + newsletter**     | "EXPLORE GLOBAL OPPORTUNITIES" with careers link and inline newsletter signup                                                                                                                                                                                                                                               | Newsletter card                    |
| 11  | **Footer**                   | Nav, socials, Dubai HQ address, legal                                                                                                                                                                                                                                                                                       | Footer                             |

### 5.2 About

1. Page hero: "BUILT ON A FOUNDATION OF STRUCTURE, SUBSTANCE, AND TRUST." + about photo.
2. Story: "What began in 1992 as a bold vision…" (current copy, edited).
3. **Timeline** (new): 1992 founding → expansion into each country → key milestones (dates needed from client).
4. Mission & Vision: two large value blocks.
5. Core values: stacked value blocks (Integrity, Transparency, Trust, Excellence, Innovation, Accountability).
6. Group at a glance: stats.
7. CTA to Leadership and Partners.

### 5.3 Leadership

1. Hero: "BUILT ON A FOUNDATION OF STRUCTURE & TRUST." (+ chess photo or, better, a group photo).
2. **Chairman feature**: large portrait, name, title, full quote.
3. **Board of Directors**: portrait cards: Omar Ghrghar (Vice-Chairman of the Board), Mahmoud Ghrghar (Chief Executive Officer), Malik Ghrghar (Managing Partner), Badr Ghrghar (Managing Partner). Click opens a side panel with bio and press links.
4. In the press: Forbes features linked from the Newsroom.

### 5.4 Industries & Companies (`/industries`)

1. Title "OUR DIVERSIFIED INDUSTRIES" + intro.
2. Toggle **By industry / All companies**.
3. **Filter bar**: Industry (9) · Country (UAE, Libya, Egypt, UK, France).
4. **List rows**: one row per company: name, industry label, one-line description, country tag, `↗`.
5. Empty state for filters with no matches.

### 5.5 Industry detail (`/industries/[industry]`), 9 pages

1. Hero image + industry name + intro paragraph.
2. **Companies in this industry**: list rows.
3. Capabilities (bulleted "solutions" lists from the current site, shortened).
4. Expertise / Partnerships / End-to-end services: three short columns. (Current copy is long and repetitive across industries; edit it to around 40% of its length.)
5. Gallery (2–4 images).
6. Next industry → (pager).

### 5.6 Company detail (`/companies/[company]`), 18 pages

1. Hero image + company name + industry and country tags.
2. Facts panel: HQ, website, phone, email, socials (only the fields that exist).
3. Description.
4. Gallery (the 2–3 images per company on the current site).
5. "Visit website ↗" CTA when there is one.
6. More from this industry (list rows) + Partners CTA.

### 5.7 Global Presence (new)

1. Title "OUR GLOBAL JURISDICTION".
2. Outline map with markers: Dubai (HQ), Tripoli, Benghazi, Cairo, Scotland, France (Château De Bouillon).
3. Per-country rows: country, offices/cities, companies (linked), live local time.
4. HQ address card: 9th Floor, O14 Tower, Marasi Drive, Business Bay, Dubai, UAE + map link.

### 5.8 Sustainability & Impact

1. Hero: "SUSTAINABILITY AND INNOVATION FOR A BETTER FUTURE".
2. Five pillars as stacked value blocks: **Accountability** (responsible operations, innovation culture, environmental responsibility) · **Transparency** (expansion and sustainable growth) · **Trust** (people and communities) · **Excellence** (tech-enabled solutions) · **Integrity** (trusted partnerships). Each opens to 3–4 short points.
3. Impact stats: jobs created, waste reduction %, new innovations (**real numbers needed**: they show 0 today).
4. Closing statement + CTA.

### 5.9 Partners & Investors (new)

1. Hero: "PARTNER WITH GHRGHAR".
2. Why partner: scale, presence in 5 countries, 9 industries, track record (Alkorayef / Aisco irrigation partnership as a case).
3. Partnership types: strategic / distribution, co-investment, supply, government and infrastructure.
4. Enquiry form: name, company, country, enquiry type, message, optional attachment. Routed to a dedicated inbox.
5. Press and leadership links for due diligence.

### 5.10 Newsroom (`/news`)

1. Featured story (large image card).
2. Filter by type: Press · Partnership · Announcement.
3. Card grid, newest first.
4. Article page: title, date, type, source (e.g. Forbes) with a link to the original, body, related articles.

### 5.11 Careers

1. Hero: "JOIN PIONEERS IN SHAPING THE FUTURE".
2. Letter from the CEO (current copy).
3. Open positions as list rows (title, company, country, type), filterable by country and industry.
4. General application form: name, email, phone, position, CV (PDF), message.
5. Empty state when there are no roles: "No open roles right now — send us your CV."

### 5.12 Contact

1. "GET IN TOUCH" + form: name, email, company, phone, enquiry type (General, Partnership, Press, Careers), message.
2. Dubai HQ address + map link + socials.
3. Country office list (from Global Presence).

### 5.13 Privacy Policy

Current text, reviewed for UAE PDPL, UK GDPR (Scotland) and EU GDPR (France), and updated for the CV upload and newsletter.

---

## 6. Content inventory (from ghrghar.com)

### 6.1 Companies (18)

| Company                   | Industry                        | HQ / country         | Website           |
| ------------------------- | ------------------------------- | -------------------- | ----------------- |
| Ghargrow Agro-Industries  | Agriculture                     | Benghazi, Libya      | ghargrow.com      |
| Lodge Hill Farms          | Agriculture                     | Scotland, UK         | —                 |
| Ghrghar Automotive        | Automotive                      | _not stated_         | —                 |
| Ghrghar General Trading   | General Trading                 | _not stated_         | —                 |
| Acacus Restaurant         | Hospitality                     | Cairo, Egypt         | acacuseg.com      |
| Château De Bouillon       | Hospitality                     | France _(confirmed)_ | —                 |
| FirstStay Holiday Homes   | Hospitality                     | Dubai, UAE           | firststay.ae      |
| Kimbo Coffee              | Hospitality                     | Dubai, UAE           | kimbo.ae          |
| Ghrghar Steel Fabrication | Industrial Goods & Construction | _not stated_         | —                 |
| Ghrghar Construction      | Industrial Goods & Construction | Libya                | —                 |
| Ghrghar Readymix          | Industrial Goods & Construction | Libya                | —                 |
| Ghrghar Logistics         | Logistics                       | UAE                  | —                 |
| Ghrghar Manufacturing     | Manufacturing                   | UAE                  | —                 |
| Ghrghar Towers            | Real Estate                     | Cairo, Egypt         | —                 |
| Tajura Compound           | Real Estate                     | Tripoli, Libya       | —                 |
| Tripoli Hills             | Real Estate                     | Tripoli, Libya       | —                 |
| Saif Residences           | Real Estate                     | Egypt                | —                 |
| 9ine Marketing Solutions  | Digital Solutions               | Dubai, UAE           | 9inesolutions.com |

Phone numbers, emails and socials per company are on the current company pages and will be migrated into the CMS (see the implementation plan, phase 4).

### 6.2 Other content

- **Leadership:** Chairman (name not shown on the current site), Omar, Mahmoud, Malik and Badr Ghrghar.
- **News:** 3 items: Forbes (Mahmoud Ghrghar, "go public"), Forbes (Badr Ghrghar), Ghargrow × Alkorayef/Aisco partnership.
- **Socials:** LinkedIn, Instagram (`@ghrghar_group`), Facebook.
- **HQ:** 9th Floor, O14 Tower, Marasi Drive, Business Bay, Dubai, UAE.

### 6.3 Content issues on the current site to fix before launch

| Issue                                                                                                                                        | Where                 | Action                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------------------------------------- |
| All stat counters show **0**                                                                                                                 | Home, Sustainability  | Supply real numbers                    |
| "Since 1992" vs "over twenty-two years"                                                                                                      | About vs Home/Careers | Pick one (1992 → 34 years)             |
| Stat captions are template text ("Helping startups get funding", "knit-packed team of marketers")                                            | Home                  | Rewrite                                |
| Chairman's name missing                                                                                                                      | Home, Leadership      | Add name and title                     |
| Steel Fabrication copy mentions "Emerald Steel" and "40 years"                                                                               | Company page          | Rewrite                                |
| General Trading has slug `ghrghar-readymix-copy`                                                                                             | Company page          | New slug + redirect                    |
| Readymix lists a +20 (Egypt) phone with a Libya HQ                                                                                           | Company page          | Confirm                                |
| Ghrghar Logistics has no description                                                                                                         | Company page          | Write one                              |
| Kimbo and Château descriptions read like third-party text ("Kimbo is an Italian brand that operates in the UAE mainly through distributors") | Company pages         | Rewrite from the group's point of view |
| News dates differ between list and article (e.g. Aug 19, 2024 vs Aug 3, 2025); every article is tagged "Partnership"                         | Newsroom              | Fix dates and types                    |
| Alkorayef article title names the Group, but the body is about Ghargrow / Aisco                                                              | News                  | Align the title                        |
| Leadership intro talks about "venture capital… founders"                                                                                     | Leadership            | Rewrite for a family holding           |
| Typo "Philiosophy"                                                                                                                           | About                 | Fix                                    |
| Industry copy is long and nearly identical between industries                                                                                | Industry pages        | Edit down                              |
| Several stock photos                                                                                                                         | Various               | Replace over time                      |

---

## 7. Technical direction (summary)

- **Next.js (App Router) + TypeScript + Tailwind CSS + GSAP**, hosted on Vercel.
- **Sanity** for news, careers, companies, industries, leadership, values, stats and global settings.
- **i18n-ready**: `[locale]` routing with English only at launch, logical CSS properties (`ms-`/`me-`, `start`/`end`) everywhere so RTL Arabic is a content task later, not a rebuild.
- Forms: server actions → email (e.g. Resend) + bot protection (Cloudflare Turnstile); CVs stored privately (Sanity asset or S3) with a retention policy.
- SEO: per-page metadata, `Organization` and `Corporation` JSON-LD with subsidiaries, sitemap, redirects from the current URLs.
- Performance: Lighthouse ≥ 90 on mobile, images via `next/image` (AVIF/WebP), lazy GSAP.
- Accessibility: WCAG 2.1 AA, keyboard-navigable filters and menus, reduced-motion support.

Full sequencing is in [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md).

---

## 8. Open questions for the client

1. **Chairman:** full name, title and a short bio?
2. **Château De Bouillon:** which town or region in France, for the map and company page?
3. **Real numbers** for stats (companies, employees, countries, jobs created, waste reduction).
4. **Timeline milestones** for the About page.
5. **HQ city** for Automotive, General Trading and Steel Fabrication.
6. **Who receives** partner/investor enquiries, contact messages and CVs (one inbox or several)?
7. **Google Sans licence**, or use Inter only?
8. **Newsletter:** which provider, and who sends it?
9. **Own photography:** is a shoot planned to replace the stock images?

---

## Appendix A: Varsity → Ghrghar mapping

| Varsity element                                                    | Used?        | Ghrghar version                                                |
| ------------------------------------------------------------------ | ------------ | -------------------------------------------------------------- |
| Topbar with date, time, centred wordmark, Contact button           | ✅           | Live clocks for group cities, mono logo, forest Contact button |
| Hero photo + thin grid + drifting words + giant uppercase headline | ✅           | Group photography, keywords = industries, cities, values       |
| "We back early / and stay useful" logo strip                       | ❌           | —                                                              |
| Pillar colour blocks                                               | ✅ (adapted) | Value blocks in forest / sand / ink / cream                    |
| Portfolio list with SECTOR filter and ↗ rows                       | ✅           | Companies list with Industry + Country filters                 |
| Checkerboard team grid                                             | ❌           | Chairman feature + portrait cards                              |
| "Stay close to what's next" newsletter image card                  | ✅           | Careers + newsletter card                                      |
| Minimal two-column footer                                          | ✅           | Same, plus HQ address                                          |
| 2px radius, hairline borders, uppercase labels                     | ✅           | Same                                                           |
| Serif display font                                                 | ❌           | Inter Display uppercase                                        |
| Lime / pink / orange accents                                       | ❌           | Site palette only                                              |

## Appendix B: Downloaded assets (`assets/source/`, 94 files)

| Prefix                                                                                       | What it is                           |
| -------------------------------------------------------------------------------------------- | ------------------------------------ |
| `logo-*`                                                                                     | Logo PNGs from the site header       |
| `home-hero-*`                                                                                | Home hero slideshow photos (3)       |
| `home-chairman.png`                                                                          | Chairman portrait                    |
| `home-industry-*`, `home-misc-*`                                                             | Home industry tiles                  |
| `home-world-map.svg`, `home-locations.svg`                                                   | Map graphics                         |
| `about-*`, `leadership-*`, `sustainability-*`, `careers-*`, `contact-*`, `industries-hero-*` | Page hero images                     |
| `leader-omar/mahmoud/malik/badr`                                                             | Board portraits                      |
| `ind-*-card`                                                                                 | One card image per industry (9)      |
| `co-<company>-1/2/3`                                                                         | Per company: 1 = hero, 2–3 = gallery |
| `news-*`                                                                                     | Newsroom images                      |
| `footer-bg.png`                                                                              | Footer background                    |

> The logo PNG from the site is raster. Ask the client for the **vector logo (SVG/AI)** in mono black and mono white, plus the icon mark on its own (for favicon and social cards).
