# CODEX RULES. Read this fully before every task. Never ask the owner questions.
If something is unclear, choose the safest option, apply it, and list it under
"Decisions taken" in your final report. These rules override "ask me" in any task.

## A. Working rules
1. Branch: redesign/portfolio-v2 only. Never commit to main. Never merge. Never run seed or
   migration commands against any deployed database; run only against local PGlite.
2. Real app lives in web/ (Next.js 16 App Router, React 19, TypeScript, Drizzle, Neon/PGlite
   CMS with /admin). Root src/ is a legacy CRA app: do not touch it, except the seed JSON
   src/data/portfolioData.json when a task says so. Do not change the DB schema.
3. Never break: CMS content flow, /admin, ?group= and ?type= deep links, browser history,
   legacy type aliases, custom types, unassigned view, filtered-URL noindex + canonical,
   featured ordering, theme toggle, contact form logic, blog + RSS, service routes,
   analytics, sitemap, metadata, JSON-LD, 404.
4. Responsive is mandatory and equal in priority to design: 360, 390, 768, 1024, 1440,
   1920px, light and dark. No horizontal scroll, no overlap, tap targets >= 44px (footer
   social buttons are 38px today: fix). Never weaken a design to make it responsive;
   design the mobile layout deliberately, not as a shrunk desktop.
5. Respect prefers-reduced-motion. WCAG AA contrast. Visible focus states. Semantic HTML.
6. Quality gates after every task: type-check and build must pass. Lint baseline is
   21 errors / 18 warnings: do not increase it. Commit with a clear message.
7. Honest only: never invent facts, metrics, testimonials, reviews, links, download
   counts. No keyword stuffing, no hidden text, no schema for content not visible on page.

## B. Decisions already made
- Missing media (screenshots/videos/SVG): owner uploads later via /admin. Not a blocker.
  Never use stock or fake images. Use a refined typographic fallback cover; pages must look
  finished with no media and great once media is added.
- Missing links: leave the field empty; the button simply does not render. No TODO text on
  public pages.
- Baby SOS architecture: Flutter, Dart, Thin MVVM, Dio. Remove "GetX" from public text.
- FoxtInn App Store link: https://apps.apple.com/app/id6761507697
- Beep: no store/live links, never claim it is live. Draft/unpublished if CMS supports it;
  else publish as a case study ("Built a multi-role mobility and food-delivery platform for
  Nassau").
- Featured projects: FoxtServe, FoxtInn, Campus Insight II, Baby SOS, plus Rabbet (add Beep
  only if it is published).
- Forbidden claims: 15,000+ students, 99.9% uptime, 90% faster, military-grade, 100%
  protection. Allowed: "10,000+ downloads" for Campus Insight (from its Play listing).
- Seeding: insert-only by default; never overwrite CMS-edited rows.

## C. Identity (single source of truth)
Zain Saeed. Android & Flutter mobile developer and full-stack developer. Lahore, Pakistan.
Kodex Technologies. 3+ years (since Sep 2022). BS Computer Science, Superior University Gold
Campus (2019-2023). Shipped Play Store apps across EdTech, FinTech, HealthTech, E-commerce,
Hospitality, plus confidential client work. Strong in REST APIs, Firebase, state management,
and now full-stack (Cloudflare Workers/D1, NestJS, Next.js, PostgreSQL, Redis, realtime, AI
voice intake).
Links: LinkedIn https://www.linkedin.com/in/zainsaeeddeveloper/ ,
GitHub https://github.com/zainsaeed111 , Instagram https://www.instagram.com/zain__world ,
Email iamzainofficial4211@gmail.com , WhatsApp https://wa.me/923049057852 .
All of these live in the CMS social_links/contact settings and feed footer, contact, hero
CTA, JSON-LD sameAs and llms.txt so they never drift apart.

## D. Project facts (use only these)
FoxtServe: property services platform, Kansas City metro. Public site with 4-step request
funnel, 24/7 AI phone intake (Twilio + xAI), internal ops workspace, Flutter app with
Customer/Admin/Technician/Subcontractor/Super Admin roles. Stack: React 19, TypeScript, Vite 8,
Cloudflare Workers, Cloudflare D1, Drizzle ORM, GitHub Actions, Twilio, Stripe, Microsoft
Graph, Google Maps; Flutter, Riverpod, go_router, Dio, flutter_secure_storage, Drift/SQLite,
Sentry, EN+ES i18n. Principle: a submitted request is not a booking. Live https://foxtserve.com
FoxtInn: multi-tenant hospitality operations platform (workforce scheduling + time clock, Smart
Housekeeping, guest tickets, chat, Finance One, AI front desk FoxtVoice, Guest Pulse, Lala AI).
4 codebases. Stack: Next.js 14, TypeScript, PostgreSQL (AWS RDS) + Prisma, Redis, Socket.io, AWS
SQS/SES/S3, Stripe, Twilio, multiple LLM providers; React 18, Vite 6, React Query, Tailwind,
shadcn; Expo 54 / React Native; ECS Fargate, Amplify, EAS. Links: https://www.foxtinn.com ,
Play https://play.google.com/store/apps/details?id=com.foxtcon.foxtinn , App Store above.
Beep: ride-sharing + food-delivery platform for Nassau, The Bahamas. One Flutter app for
riders, drivers, vendors + admin web console. Flutter, Riverpod, go_router, Dio; NestJS,
TypeScript, Socket.IO, PostgreSQL + PostGIS, TypeORM, Redis, S3; admin in Next.js.
Campus Insight II (SKANS): native Android. Kotlin/Java, MVVM + Clean Architecture, Hilt,
Retrofit/OkHttp, Room, Media3 ExoPlayer, Zoom native SDK, PDFTron, WorkManager, OneSignal + FCM,
Crashlytics. Hardware device binding, FLAG_SECURE, signed expiring video URLs, offline
downloads, in-app live classes, tutor attendance + course coverage. 10,000+ downloads.
Play: https://play.google.com/store/apps/details?id=com.dev.skanscampus
Baby SOS: on-demand childcare marketplace (SOS broadcast, caregiver matching, booking
lifecycle, in-app chat, Stripe, Checkr). Flutter, Dart, Thin MVVM, Dio. App Store
https://apps.apple.com/us/app/babysos-childcare-on-demand/id6785345774 ,
website https://babysosapp.com
Rabbet (Paylink), ParrotPal, Forsa, JKL Therapy: keep the existing site descriptions; remove
placeholder links; GitHub/Play fields stay empty unless a real URL already exists.

## E. Design direction (modern, human, NOT AI-looking)
Concept: "engineer's notebook meets editorial magazine". Calm, confident, typographic.
- Color: light = warm paper #F3F0E8 with ink #121212; dark = ink #0F0F0E with paper text.
  ONE accent (vermilion #E8421B light / #FF5A2E dark), used sparingly for links, status dot,
  focus. No gradients, no glow, no glassmorphism, no colored shadows, no purple/blue AI
  palette. Hairline 1px borders instead of shadows. Small radii (0-4px); no pill overload.
- Type (next/font, no layout shift, with fallbacks): display Instrument Serif (or Fraunces if
  unavailable), text Geist (or Inter Tight), meta/labels Geist Mono (or JetBrains Mono).
  Very large display type, tight leading, real typographic hierarchy, mono uppercase micro
  labels (year / role / platform / status).
- Layout: strong 12-column grid, asymmetric compositions, generous whitespace, numbered
  sections (01, 02...), left-aligned (not centered) hero, name-forward. Project list as an
  index (big numerals, title, type, year, arrow) with cover preview; first entry larger.
  Vary section rhythm; never repeat the same card grid twice.
- Details that feel human: Lahore local time + availability line in the hero (client-side,
  hydration-safe), small marginal notes, underline-draw link hover, custom selection color,
  tasteful custom cursor ONLY on fine pointers (never on touch).
- Motion: subtle reveal on scroll (opacity/transform), staggered by 40-80ms, max 500ms;
  no parallax, no floating blobs, no bounce. Disabled under reduced motion.
- Forbidden: centered gradient-headline hero, availability pill with glow, 3 equal feature
  cards, emoji icons, stock icon grids, generic "hover a row to preview", glass nav, stock
  photos, lorem ipsum.

## F. Copy voice
Direct, specific, first person, short sentences, concrete nouns (what shipped, for whom,
on which stack). No "next-gen, cutting-edge, seamless, robust, passionate, innovative,
leverage, empower, elevate". No slogan-style em-dash patterns. Example tone: "I build
Android, Flutter and full-stack products and ship them to real stores. Recent work: an AI
phone-intake platform for a property-services company and a multi-tenant hotel operations
system."

## G. SEO targets (use naturally)
Android developer, Android app developer Lahore, Kotlin developer, Flutter developer Pakistan,
mobile app developer Lahore, mobile app developer Pakistan, hire Android developer, hire
Flutter developer, web developer Lahore, full stack developer Pakistan, Next.js developer,
Cloudflare Workers developer, React Native developer, custom software development Pakistan.
