# CODEX RULES. Read fully before every task. Never ask the owner questions.
If something is unclear, choose the safest option, apply it, and list it under
"Decisions taken" in your final report. If a task was already done earlier, VERIFY it and fix
only what is missing or wrong; never duplicate work.

## A. Working rules
1. Branch redesign/portfolio-v2 only. Never merge. Never run seed/migration commands against
   a deployed database; use local PGlite only.
2. Real app: web/ (Next.js 16 App Router, React 19, TypeScript, Drizzle, Neon/PGlite CMS with
   /admin). Root src/ is a legacy CRA app: do not touch it except src/data/portfolioData.json
   when a task says so. No DB schema changes.
3. Never break: CMS flow, /admin, ?group= and ?type= deep links, history/back, legacy type
   aliases, custom types, unassigned view, filtered-URL noindex + canonical, featured
   ordering, theme toggle, contact form logic, blog + RSS, service routes, analytics,
   sitemap, metadata, JSON-LD, 404.
4. Responsive equals design in priority: 360, 390, 768, 1024, 1440, 1920px, light + dark.
   No horizontal scroll, no overlap, tap targets >= 44px (footer socials are 38px: fix).
   Design the mobile layout deliberately; never weaken a design to make it responsive.
5. prefers-reduced-motion respected. WCAG AA contrast. Visible focus. Semantic HTML.
6. Gates after every task: type-check + build pass. Lint baseline 21 errors / 18 warnings:
   never increase. Commit with a clear message. At the end of each task print "HOW TO CHECK":
   which URL/breakpoint/theme to look at after `npm run dev` in web/.
7. Honest only: no invented facts, metrics, testimonials, reviews, links, hours, prices,
   download counts. No keyword stuffing, no hidden text, no schema for content not visible.
8. Content I cannot verify is omitted, not guessed.

## B. Decisions already made
- Missing media: owner uploads later in /admin. Never use stock/fake images. Use a refined
  typographic fallback cover. Pages must look finished with zero media and great with media.
- Missing links: leave the field empty; the button does not render. No TODO text on public
  pages.
- FoxtInn mobile framework is stated inconsistently in my sources: on public pages write only
  "iOS and Android mobile app" (no framework name). Baby SOS state management is also
  inconsistent: write "Flutter, Dart, MVVM, Clean Architecture, REST APIs" without naming
  GetX or any state library for Baby SOS. JKL Therapy: Flutter, Dart, Provider.
- FoxtInn App Store link: https://apps.apple.com/app/id6761507697
- Beep: no store/live links; never claim it is live; draft/unpublished if CMS supports it,
  else a case study described as "Built a multi-role mobility and food-delivery platform for
  Nassau".
- Featured order: Campus Insight II, FoxtInn, FoxtServe, Baby SOS, Rabbet (Beep only if
  published).
- Forbidden claims: 15,000+ students, 99.9% uptime, 90% faster, military-grade, 100%
  protection. Allowed: "10,000+ downloads" for Campus Insight II.
- Seeding is insert-only by default; never overwrite CMS-edited rows.

## C. Identity (single source of truth)
Zain Saeed. Full-Stack Developer (Flutter & Node.js), with a strong specialty in native
Android (Kotlin) and mobile apps. 4+ years (since Sep 2022). Works remotely with clients and
teams worldwide. Based in Lahore, Pakistan (PKT, UTC+5). Current role: Full-Stack & Mobile
Developer, Kodex Technologies, Lahore. BSc Computer Science, Superior University, Lahore
(2019-2023).
Summary (use as source for all bios): production mobile and web applications; strong
background in Flutter and native Android (Kotlin) plus Node.js, Next.js and REST API
development; owns features end to end from UI to backend integration; shipped apps for real
users in EdTech, HealthTech, Hospitality and FinTech; comfortable in small remote teams and
writing clear technical updates; uses AI-assisted development tools to speed up delivery while
keeping code quality and testing standards high.
Skills: Flutter (Dart), Provider, MVVM, Clean Architecture; Node.js, Next.js, React,
TypeScript, REST APIs, socket integration; Kotlin, Android SDK, Retrofit, Hilt, Room, Media3,
WorkManager; Firebase (Auth, Firestore, Analytics, Crashlytics); Cloudflare Workers/D1,
Postgres, Prisma/Drizzle; Git, CI/CD, Agile/Scrum, Play Store publishing, performance
optimization.
Links: LinkedIn https://www.linkedin.com/in/zainsaeeddeveloper/ , GitHub
https://github.com/zainsaeed111 , Instagram https://www.instagram.com/zain__world , Email
iamzainofficial4211@gmail.com , WhatsApp https://wa.me/923049057852 . All live in the CMS
social_links/contact settings and feed footer, contact, hero CTA, JSON-LD sameAs and llms.txt.
Positioning: global + remote. Lead with "Full-Stack Developer, Android & mobile specialist".
Lahore/Pakistan appears only in About, contact, footer and Person JSON-LD address, never in
titles/H1/meta.

## D. Project facts (use only these)
FoxtInn: hotel workforce and operations platform, multi-tenant. Full-stack ownership: web app,
Node.js backend, iOS/Android mobile app. Scheduling, geofenced time clock, tasks, Smart
Housekeeping, guest requests/tickets, chat, Finance One owner dashboards, AI front desk
FoxtVoice, Guest Pulse, Lala AI. Real-time updates, REST APIs. Backend/stack: Next.js 14 App
Router + TypeScript with a custom Node server, PostgreSQL on AWS RDS + Prisma, Redis,
Socket.io, AWS SQS/SES/S3, Stripe, Twilio, multiple LLM providers; web: React 18, Vite 6,
React Query, Tailwind, shadcn. Links: https://www.foxtinn.com ,
Play https://play.google.com/store/apps/details?id=com.foxtcon.foxtinn , App Store above.
FoxtServe: property services platform for the Kansas City metro. Public site with 4-step
request funnel, AI coordinator (24/7 phone intake via Twilio + xAI), internal ops workspace,
and a Flutter app with Customer/Admin/Technician/Subcontractor/Super Admin roles. Stack: React
19, TypeScript, Next-style App Router (vinext + Vite), Cloudflare Workers + D1 + Drizzle,
GitHub Actions CI/CD, Twilio, Stripe, Microsoft Graph, Google Maps; Flutter, Riverpod,
go_router, Dio, secure storage, Drift/SQLite, Sentry, EN+ES i18n. Principle: a submitted
request is not a booking. Live https://foxtserve.com
Campus Insight II (SKANS): native Android, 10,000+ downloads on Google Play. Kotlin/Java,
MVVM + Clean Architecture, Hilt, Retrofit/OkHttp, Room, Media3 ExoPlayer, Zoom native SDK,
PDFTron, WorkManager, OneSignal + FCM, Firebase Crashlytics. Role-based access, video
streaming, real-time push, hardware device binding, FLAG_SECURE, signed expiring video URLs,
offline downloads, in-app live classes, tutor attendance + course coverage. Optimized
performance and reduced crashes. Play:
https://play.google.com/store/apps/details?id=com.dev.skanscampus
Rabbet (Paylink): FinTech Android app for the Egyptian market. Secure payments, OTP
authentication, transaction workflows, careful error handling. Kotlin, Firebase, Retrofit.
Baby SOS: on-demand childcare marketplace (SOS broadcast, caregiver matching, booking
lifecycle, in-app chat, Stripe, Checkr). Flutter, Dart, MVVM, Clean Architecture, Dio. App
Store https://apps.apple.com/us/app/babysos-childcare-on-demand/id6785345774 , website
https://babysosapp.com
JKL Therapy: medical therapy Flutter app. Secure authentication, dashboard, API integration.
Flutter, Dart, Provider, secure storage.
Star Student: e-learning app with video content, course modules, progress tracking, Firebase
Authentication and Firestore, offline support for downloaded lessons, push notifications.
Beep: ride-sharing + food-delivery platform for Nassau, The Bahamas. One Flutter app for
riders/drivers/vendors + admin web console. Flutter, Riverpod, go_router, Dio; NestJS,
TypeScript, Socket.IO, PostgreSQL + PostGIS, TypeORM, Redis, S3; admin in Next.js.
ParrotPal, Forsa: keep the existing site descriptions; remove placeholder links.

## E. Design direction (modern, human, NOT AI-looking)
Concept: "engineer's notebook meets editorial magazine". Calm, confident, typographic.
- Color: light = warm paper #F3F0E8 with ink #121212; dark = ink #0F0F0E with paper text. ONE
  accent (vermilion #E8421B light / #FF5A2E dark) for links, status dot, focus. No gradients,
  glow, glassmorphism, colored shadows, purple/blue AI palette. 1px hairlines instead of
  shadows. Small radii (0-4px).
- Type (next/font, no layout shift, fallbacks): display Instrument Serif (or Fraunces), text
  Geist (or Inter Tight), mono labels Geist Mono (or JetBrains Mono). Huge display type, tight
  leading, mono uppercase micro-labels (year / role / platform / status).
- Layout: 12-column grid, asymmetric, generous whitespace, numbered sections, left-aligned
  name-forward hero. Projects as an index (big numerals, title, type, year, arrow) with cover
  preview, first entry larger. Different rhythm per section; never repeat one card grid.
- Human touches that are TRUE (no fake content): live Lahore time + "remote, worldwide" line
  in the hero (hydration-safe); a timeline from the resume (2019-2023 BSc, Sep 2022 present
  Kodex Technologies, with real project milestones from section D); a "How I work" section
  from the resume (owns features end to end, small remote teams, clear written technical
  updates, Agile, CI/CD, AI-assisted development with quality and testing standards kept);
  small marginal notes; underline-draw link hover; custom selection color; a time-zone helper
  (pick your city, see current time in Lahore, using Intl, no claimed working hours); optional
  custom cursor on fine pointers only.
- 5-second hiring scan: within the first screen a recruiter must see title, core stack, proof
  (10,000+ downloads, shipped Play Store/App Store apps), remote/worldwide, availability CTA.
- Motion: subtle opacity/transform reveal, stagger 40-80ms, max 500ms; no parallax/blobs/
  bounce; none under reduced motion.
- Forbidden: centered gradient-headline hero, glowing availability pill, 3 equal feature
  cards, emoji icons, stock icon grids, glass nav, stock photos, lorem ipsum, fake logos,
  fake testimonials, fake stats.

## F. Copy voice
Direct, specific, first person, short sentences, concrete nouns (what shipped, for whom, on
which stack). Banned words: next-gen, cutting-edge, seamless, robust, passionate, innovative,
leverage, empower, elevate, world-class. No slogan-style em-dash patterns. Example: "I build
Android, Flutter and full-stack products and ship them to real stores. Recent work: an AI
phone-intake platform for a property-services company and a multi-tenant hotel operations
system."

## G. SEO strategy (global, mobile-first, full-stack)
PRIMARY: hire Android developer, hire Flutter developer, Android developer for hire, Flutter
developer for hire, freelance Android developer, freelance Flutter developer, remote Android
developer, remote Flutter developer, hire full stack developer, remote full stack developer,
full stack mobile developer, Flutter and Node.js developer, Kotlin Android developer.
SECONDARY: Next.js developer for hire, Cloudflare Workers developer, React Native developer
for hire (only if supported by content; otherwise omit), hire mobile app developer.
BRAND: Zain Saeed full stack developer, Zain Saeed Android developer, Zain Saeed Flutter
developer, ZainCodes, each project name.
AUTHORITY / BLOG: Flutter Riverpod clean architecture, Android Hilt MVVM Room offline,
WorkManager video download Android, Zoom SDK Android integration, FLAG_SECURE Android,
Cloudflare Workers D1 Drizzle.
Not targeted: "mobile app development company", "software house", Lahore/Pakistan phrases in
titles/H1/meta. Use "developer" (a person), not "company". One primary per page, never
repeated as primary elsewhere; natural use in title, H1, first paragraph, one H2, image alt,
internal anchor text.
Regions: no per-country pages (doorway risk). One /hire page covers regions listed in
docs/CLIENT-FACTS.md (default: Europe incl. the Baltics and Nordics, UK and Ireland, Gulf,
North America, Australia and New Zealand, Singapore).
Hiring-surface keywords on /hire: hire remote Android developer, hire remote Flutter
developer, hire remote full stack developer Europe, remote mobile developer for startups.

## H. AI-search rules
Allow reputable AI/search crawlers on public pages. llms.txt lead line: "Zain Saeed is a
full-stack developer (Flutter, Node.js, Next.js) and Android (Kotlin) and mobile app
specialist who works remotely with clients and teams worldwide." Same name, title, location,
skills across site, JSON-LD, llms.txt, LinkedIn text and resume text.
Do not invent working hours, prices, payment methods or languages: use only values from
docs/CLIENT-FACTS.md; if a value is empty, omit that line.
