# ZainCodes Master Blog Writing & SEO Playbook

> **Hand this file to any AI agent or follow it yourself before writing a single word.**
> Mission: Rank high-intent tech articles on Google, build real E-E-A-T authority for `zaincodes.tech`, and maximize Google AdSense RPM + affiliate/client conversions — with **zero AI slop** and **zero CMS/build issues**.

---

## 1. Strategic Positioning & Revenue Formula

Generic consumer tech news earns $1–$3 RPM and gets crushed by mega-sites. `zaincodes.tech` wins by targeting **Tier-1 developer, AI engineering, cloud deployment, and mobile architecture search intent**:

`High-Intent Problem Keyword × Real First-Hand Engineering Proof × Clean Technical SEO × AdSense Policy Safety = Sustainable Traffic & High RPM`

### Approved Niche Pillars (Must Map to Existing DB Categories)
Every article **must** belong to one of the 4 core pillars seeded in `web/src/db/client.ts`:

| Pillar | DB Category Slug | Best-Performing Sub-Topics (2026) | Search & Monetization Intent |
|---|---|---|---|
| **1. AI Dev & Automation** | `ai-tools-automation` | MCP servers & token cost optimization, AI coding agent workflows, LLM API wrappers, rate limiting, RAG/`pgvector` architecture | Highest growth + strong cloud/SaaS CPC ($8–$25+) |
| **2. Mobile Engineering** | `mobile-development` | Android Kotlin/Jetpack Compose, **Media3 / ExoPlayer** streaming, Flutter vs KMP, Google Play Console policy/rejection fixes | Core ZainCodes E-E-A-T authority + low competition |
| **3. Web, Cloud & SaaS** | `web-full-stack-development` | Next.js 16 production builds, Hostinger vs Vercel vs Cloudflare Workers, Neon Postgres, Cloudflare R2, Core Web Vitals | Highest commercial/hosting CPC ($10–$35+) + affiliates |
| **4. Error-Fix Tutorials** | `developer-tutorials` | Exact production error fixes (Turbopack panics, Gradle/NDK issues, DNS/SSL setups, Drizzle migrations) | Fastest ranking on newer domains; captures urgent searchers |

*(Use `technology-trends-analysis` only for data-backed annual architecture comparisons, never vague opinion fluff.)*

---

## 2. Keyword Selection Rules (Mandatory Filter)

Never pick a broad vanity keyword like `"What is Next.js"` or `"Best AI tools"`. A keyword passes **only** if it meets **all 4 criteria**:
1. **Specific Intent:** Targets a real error message, comparison (`X vs Y for Z`), migration, or production implementation (`How to fix / build / configure X in Y`).
2. **Low-to-Medium Competition:** Long-tail (4–9 words) where official docs only give brief snippets and lack full production walkthroughs.
3. **Commercial or Engineering Value:** Attracts developers, founders, or CTOs (triggers cloud, SaaS, dev-tool, and hosting ads — high Tier-1 CPC).
4. **Verifiable Proof:** You can back every command, version, config, and trade-off with real documentation, repo code, or live testing.

---

## 3. Humanized Writing & Anti-AI-Slop Rules (STRICT)

Google's Helpful Content & spam systems downrank generic AI structure. Every draft **must** pass these rules:

### A. Banned AI Clichés (Instant Reject — Zero Tolerance)
Never use any of these phrases or equivalents:
- *"In today's fast-paced digital landscape / world..."*
- *"Let's dive in / delve into / explore the realm of..."*
- *"Game-changer / revolutionize / cutting-edge / next-level / unlock the full potential..."*
- *"Seamless integration / robust ecosystem / tapestry / landscape..."*
- *"In conclusion / To wrap up / All in all..."*
- Fake rhetorical filler (*"Ever wondered why...?"*, *"Are you tired of...?"*)

### B. Required Human Engineering Signals
1. **Hook With the Real Problem in 3 Lines:** Start directly with the exact failure, production constraint, or real benchmark — no history lessons (*"Next.js was created by Vercel in..."*).
2. **First-Person Engineering Voice:** Write from a builder's perspective (*"When deploying Next.js 16 to Hostinger...", "Here is the exact trade-off...", "This breaks if you forget..."*).
3. **Concrete Proof Over Vague Claims:** Include exact error logs, version numbers, config files, CLI flags, and "When NOT to use this" edge cases.
4. **Sentence Rhythm (Burstiness):** Mix short, direct 6–12 word lines with clear technical explanations. Keep paragraphs 2–4 lines max for mobile readability and higher ad viewability.
5. **100% Verified Facts:** Never invent benchmarks, dollar figures, stats, or API flags. Verify every package version, flag, and URL via official docs, `search_web`, or codebase files before writing.

---

## 4. Technical SEO, CMS & AdSense Rules

These rules match `web/src/lib/blog/sanitize.ts`, `web/src/lib/blog/seo-check.ts`, and `web/src/components/admin/BlogEditor.tsx`:

### Metadata & Length Targets
- **Article Title (`title`):** `40–65` characters (never `> 70`). Front-load the primary keyword naturally.
- **URL Slug (`slug`):** Lowercase `kebab-case` (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), short and keyword-focused (no dates or stop-words unless essential).
- **SEO Title (`seoTitle`):** `<= 60` characters.
- **Meta Description (`seoDescription`):** `120–160` characters (never `> 165`), stating the concrete fix/outcome.
- **Excerpt (`excerpt`):** `120–180` characters, punchy summary for `/blog` cards.
- **Word Count (`bodyHtml`):** `1,100–2,000` words for pillar/tutorial guides (never `< 800` words for AdSense-targeted posts).

### HTML & Sanitizer Rules (`sanitizeBlogHtml`)
- **Headings:** Use `<h2>`, `<h3>`, `<h4>` ONLY inside `bodyHtml`. **Never put `<h1>` in the body** (the page header already renders `<h1>`). Include **at least 3 `<h2>` headings** so the automatic Table of Contents (`On this page`) activates.
- **Allowed Tags:** `h2, h3, h4, p, br, hr, ul, ol, li, blockquote, pre, code, strong, em, a, img, figure, figcaption, table, thead, tbody, tr, th, td, span, div`.
- **No Base64 Images:** Never embed `data:image/...` strings (`BlogEditor` blocks base64). Use uploaded `/api/media/...` or `/public/...` paths and **always** provide descriptive `alt` + `featuredImageAlt`.
- **Internal Linking (Mandatory):** Include **2–4 natural internal links** per post pointing ONLY to real live routes:
  - Services: `/services/android-app-development`, `/services/flutter-app-development`, `/services/react-native-development`, `/services/web-app-development`, `/services`
  - Portfolio & Credibility: `/projects`, `/about`, `/contact`
  - Related blog posts: `/blog/<existing-slug>` (verify slug exists first!)
- **AdSense Policy Safety:** No pirated/cracked software, no bypassing paywalls/auth, no fake earnings claims, no keyword stuffing, no thin 300-word rewrites.

---

## 5. Workflow 1 — Human + AI Co-Writing Flow (Daily Manual/Assisted SOP)

Use this 20–30 minute daily workflow when **you** drive the topic and experience:

1. **Pick 1 Real Trigger:** Choose a real bug you solved today, a client architecture question, a Play Console issue, or a Search Console query with impressions.
2. **Write 5 Raw Notes (3 minutes):**
   - Exact error / problem / version
   - What failed first and why
   - Exact working code / config / command
   - Edge cases / trade-offs
   - Which ZainCodes service or project relates to it
3. **Run AI Using This Playbook:**
   - Give the agent/AI: `Read docs/BLOG-WRITING-PLAYBOOK.md and turn these 5 raw notes into a humanized, rank-targeted post.`
4. **Human Polish (5 minutes):**
   - Read aloud for robotic phrasing.
   - Add 1 real screenshot or terminal snippet from your own setup.
5. **Publish in `/admin`:**
   - Paste clean HTML/text into `BlogEditor`, fill `SEO Title`, `SEO Description`, `Slug`, `Category`, `Tags`, `Featured Image + Alt`, check the built-in **SEO Checklist** warnings until clean, then click **Publish** (or **Schedule**).

---

## 6. Workflow 2 — Autonomous Agent Flow (100% Reliable End-to-End Pipeline)

When the user asks an AI agent to research, write, and prepare/publish a post using this file, the agent **must** execute these 7 gates in order without skipping any step:

```mermaid
flowchart TD
    G1["1. Live Keyword & Trend Research (search_web)"] --> G2["2. Verify Versions, APIs & Repo Paths"]
    G2 --> G3["3. Check Existing Slugs & Valid Internal Routes"]
    G3 --> G4["4. Draft Humanized Article (Anti-AI-Slop + SEO Targets)"]
    G4 --> G5["5. Run Automated Validation Gate (Lengths, HTML, Links, Banned Words)"]
    G5 --> G6["6. Save Draft Artifact in docs/posts/ + Publish via Admin API if Connected"]
    G6 --> G7["7. Verify Live URL / Sitemap / SEO Checklist"]
```

### Mandatory Agent Execution Checklist
1. **Gate 1 — Live Keyword Research:** Run `search_web` for current 2026 developer pain points in one of the 4 pillars. Pick 1 specific primary keyword + 3–5 semantic secondary terms.
2. **Gate 2 — Fact & Version Verification:** Verify all framework versions, CLI flags, error messages, and official docs via `search_web` or workspace files. Never fabricate stats or code.
3. **Gate 3 — Collision & Route Check:** Inspect existing `/blog` slugs (via DB or `docs/posts/`) and verify all internal links against `web/src/app/` routes so zero `404` links are introduced.
4. **Gate 4 — Draft Generation:** Write both:
   - Ready-to-paste clean HTML (`bodyHtml` using only `ALLOWED_TAGS`, starting headings at `<h2>`)
   - Complete metadata block (`title`, `slug`, `seoTitle`, `seoDescription`, `excerpt`, `categorySlug`, `tagNames`, `featuredImageAlt`, `authorName`, `authorBio`).
5. **Gate 5 — Self-Audit (Must Pass 100% Before Output):**
   - `title`: `40–65` chars; `seoTitle`: `<= 60` chars; `seoDescription`: `120–160` chars.
   - Word count: `>= 1,100` words.
   - `<h2>` count: `>= 3`; `<h1>` count inside body: `0`.
   - Internal links: `>= 2` verified relative links (`/services/...`, `/projects`, `/about`, `/contact`, `/blog/...`).
   - Banned AI cliché scan: `0` matches.
6. **Gate 6 — Save &/or Publish:**
   - Save the complete article + metadata + copy-paste HTML block under `docs/posts/<NN>-<slug>.md`.
   - Only publish directly to DB/Admin API if explicitly requested and connected to the target production database (never publish silently to an ephemeral local DB expecting it to appear on live production).
7. **Gate 7 — Report Summary:** Return target keyword, search intent, why it can rank/earn high CPC, internal links included, and exact file path.
