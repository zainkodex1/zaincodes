import { htmlToPlainText, estimateReadingMinutes } from "@/lib/blog/sanitize";

type SqlRunner = {
  exec: (sql: string) => Promise<void>;
  query: <T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ) => Promise<{ rows: T[] }>;
};

const INITIAL_POST_SLUG = "deploy-nextjs-16-on-hostinger-fix-turbopack";
const INITIAL_POST_TITLE = "Deploy Next.js 16 on Hostinger: Fix Turbopack & Monorepo";
const INITIAL_POST_SEO_TITLE = "Deploy Next.js 16 on Hostinger (Fix Turbopack Crash)";
const INITIAL_POST_SEO_DESC =
  "Fix Next.js 16 Turbopack CSS build panics on Hostinger Node.js hosting, split a monorepo cleanly, and configure production env vars.";
const INITIAL_POST_EXCERPT =
  "A production-tested guide to deploying Next.js 16 on Hostinger Node.js hosting—fixing the Turbopack globals.css panic, monorepo root errors, and env setup.";
const INITIAL_POST_COVER = "/blog/nextjs-16-hostinger-cover.svg";
const INITIAL_POST_COVER_ALT =
  "Next.js 16 Webpack build, Git subtree hostinger branch, and Hostinger Node.js 22 deployment diagram";

const INITIAL_POST_HTML = `<p>If you try to deploy a Next.js 16 app on Hostinger Node.js hosting, your build will often pass <code>npm install</code> and then crash halfway through compilation with a Turbopack panic on <code>globals.css</code>. I hit this exact failure while shipping <a href="/projects">my own Next.js 16 portfolio and CMS</a> to Hostinger—and fixing it required changing how the build compiler runs, how the Git branch is structured, and how environment variables are wired.</p>

<p>Here is the exact build error, why Hostinger's container triggers it, and the step-by-step setup that gets a Next.js 16 app live with zero build crashes.</p>

<h2>The Exact Next.js 16 Turbopack Error on Hostinger</h2>

<p>In Next.js 16, <code>next build</code> uses Turbopack by default instead of Webpack. On a local laptop or Vercel, Turbopack compiles PostCSS and Tailwind CSS v4 without complaints. On Hostinger's Node.js build containers, however, Turbopack's Rust compiler spawns a child Node process to evaluate CSS loaders over IPC—and that worker frequently exits before Turbopack can attach to it:</p>

<pre><code>FATAL: An unexpected Turbopack error occurred.
Error [TurbopackInternalError]: Failed to write app endpoint /page

Caused by:
- [project]/src/app/globals.css [app-client] (css)
- creating new process
- node process exited before we could connect to it with exit status: 0</code></pre>

<p>If you see <code>node process exited before we could connect to it with exit status: 0</code> tied to <code>@tailwindcss/postcss</code> or <code>globals.css</code>, retrying the deploy will not fix it. Hostinger's build environment hits system/GLIBC and child-process limits when Turbopack tries to spin up external loader workers.</p>

<h2>Fix 1: Switch Production Builds to Webpack (Recommended)</h2>

<p>The cleanest, most reliable fix for Next.js 16.3+ and 16.5.x on Hostinger is to keep Turbopack for fast local development while switching the production <code>build</code> script to Webpack. Next.js 16 ships with the <code>--webpack</code> CLI flag built in, and Webpack processes PostCSS inside the main build lifecycle without spawning Turbopack's fragile IPC child process.</p>

<p>Update your <code>package.json</code>:</p>

<pre><code>{
  "engines": {
    "node": "&gt;=20.0.0 &lt;25.0.0"
  },
  "scripts": {
    "dev": "next dev --turbopack -p 3001",
    "build": "next build --webpack",
    "start": "next start"
  }
}</code></pre>

<p>Two details matter here:</p>

<ul>
  <li><strong>Pin Node.js via <code>engines</code>:</strong> Next.js 16 requires Node.js 20 or newer. Setting <code>&gt;=20.0.0 &lt;25.0.0</code> and selecting Node <code>22.x</code> in Hostinger's build settings prevents runtime mismatches.</li>
  <li><strong>Keep <code>next start</code> without a hardcoded port:</strong> Never hardcode <code>-p 3001</code> in your production <code>start</code> script. Hostinger injects its own port binding at runtime—hardcoding a custom port can cause health checks to fail after a green build.</li>
</ul>

<p>If you specifically need to keep Turbopack enabled on Next.js 16.3.0+, an alternative is setting <code>turbopackPluginRuntimeStrategy: "workerThreads"</code> inside <code>experimental</code> in <code>next.config.ts</code>. In practice, <code>next build --webpack</code> proved far more predictable on shared Node.js build containers and compiled cleanly across static and dynamic App Router routes.</p>

<h2>Fix 2: Stop Hostinger from Importing the Wrong App in a Monorepo</h2>

<p>Many developers keep their Next.js app inside a <code>/web</code> subfolder while keeping legacy files or docs at the repository root. Vercel lets you set a custom Root Directory in the UI and handles that cleanly. Hostinger's GitHub Node.js importer, by contrast, expects <code>package.json</code> at the repository root <code>/</code>—and if an older <code>package.json</code> sits at <code>/</code> (for example, an old Create React App or workspace root), Hostinger auto-detects the wrong framework preset.</p>

<p>Instead of breaking your main branch layout for Vercel or CI pipelines, use <code>git subtree split</code> to maintain a dedicated <code>hostinger</code> branch where <code>/web</code> sits cleanly at <code>/</code>:</p>

<pre><code>git subtree split --prefix=web HEAD
git branch -f hostinger &lt;split-sha&gt;
git push origin hostinger --force</code></pre>

<p>You can automate this in a 20-line Node script (<code>npm run hostinger:sync</code>) so your <code>main</code> branch keeps the monorepo structure while your <code>hostinger</code> branch always exposes a clean Next.js root. When configuring the Hostinger Web App:</p>

<ul>
  <li><strong>Framework preset:</strong> Next.js</li>
  <li><strong>Branch:</strong> <code>hostinger</code></li>
  <li><strong>Root directory:</strong> <code>./</code></li>
  <li><strong>Node version:</strong> <code>22.x</code></li>
  <li><strong>Runtime:</strong> <code>Node.js</code></li>
</ul>

<h2>Fix 3: Required Environment Variables and Database Gotchas</h2>

<p>A build can pass completely and still crash on the first login or API request if required runtime variables are missing. Before triggering your first deploy on Hostinger, verify these environment variables in your dashboard:</p>

<table>
  <thead>
    <tr>
      <th>Variable</th>
      <th>Recommended Value</th>
      <th>Why It Breaks If Missing</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>NEXT_PUBLIC_SITE_URL</code></td>
      <td><code>https://yourdomain.com</code></td>
      <td>Canonical URLs, OpenGraph tags, and <code>sitemap.xml</code> fall back to default or localhost values.</td>
    </tr>
    <tr>
      <td><code>AUTH_SECRET</code></td>
      <td>Random 32+ character string</td>
      <td>Session signing and CSRF validation throw errors when shorter than 32 characters.</td>
    </tr>
    <tr>
      <td><code>STORAGE_DRIVER</code></td>
      <td><code>local</code> or <code>r2</code></td>
      <td>Controls whether uploaded images go to local disk or object storage like Cloudflare R2.</td>
    </tr>
    <tr>
      <td><code>DATABASE_URL</code></td>
      <td>External Postgres URL (e.g. Neon)</td>
      <td>Embedded local databases like PGlite can reset across Git redeploys if storage is ephemeral.</td>
    </tr>
  </tbody>
</table>

<p><strong>Crucial durability warning:</strong> If your Next.js app includes an admin CMS, blog posts, or user-uploaded media, do not rely on local filesystem storage (<code>.data/pglite</code> or <code>public/uploads</code>) long-term on a Git-deployed Node container. Connect a free-tier external Postgres database like Neon via <code>DATABASE_URL</code> and object storage like Cloudflare R2 so your content survives every redeploy.</p>

<h2>Connecting an External Domain to Hostinger Without Downtime</h2>

<p>If your domain is registered at another provider (or previously pointed to Vercel), Hostinger initially provisions your Node.js app alongside a temporary preview domain. To move your production domain over cleanly:</p>

<ol>
  <li><strong>Verify the build first:</strong> Confirm your latest commit shows <code>Completed</code> in Hostinger's Deployments tab and patch any security advisories before switching traffic.</li>
  <li><strong>Delete conflicting placeholder slots:</strong> If you previously created an empty PHP site under that domain, Hostinger will move the old empty slot to a temporary domain when you attach your domain to the new Node.js Web App.</li>
  <li><strong>Update Nameservers:</strong> In your domain registrar's DNS panel, replace old nameservers with Hostinger's two custom nameservers (for example, <code>orbit.dns-parking.com</code> and <code>horizon.dns-parking.com</code>), remove any leftover 3rd/4th slots, and click <strong>I've updated Nameservers</strong> in Hostinger.</li>
  <li><strong>Wait for SSL and A-record propagation:</strong> Nameserver switches usually propagate within 10–30 minutes (occasionally up to a few hours), after which Hostinger provisions HTTPS automatically.</li>
</ol>

<h2>When Should You Use Hostinger vs. Vercel or Cloudflare?</h2>

<p>Hosting choices come with real trade-offs. Hostinger Node.js Web Apps work well if you already pay for a hosting plan, want predictable flat monthly pricing without surprise bandwidth bills, and want your domain, email, and Node runtime under one dashboard. However, if you want zero-config Turbopack builds, automatic preview URLs per pull request, and instant global edge caching out of the box, Vercel or Cloudflare Workers (via OpenNext) remain smoother developer workflows.</p>

<p>That is why structuring your app cleanly—standard <code>next start</code> for Node hosts, <code>DATABASE_URL</code> for portable Postgres, and S3/R2-compatible storage—is worth the extra hour upfront. You never get locked into a single host.</p>

<p>If you are shipping a <a href="/services/web-app-development">custom Next.js web application</a> or need help untangling a production deployment, check out my <a href="/about">engineering background</a> or <a href="/contact">reach out directly</a> with your stack and build logs.</p>`;

/**
 * Publish the initial flagship article once when the blog_posts table is empty.
 * Leaves any existing or user-edited posts completely untouched.
 */
export async function seedInitialBlogPostIfEmpty(client: SqlRunner) {
  const countRes = await client.query<{ cnt: number }>("SELECT COUNT(*)::int AS cnt FROM blog_posts");
  if ((countRes.rows[0]?.cnt ?? 0) > 0) return;

  const catRes = await client.query<{ id: number }>(
    "SELECT id FROM blog_categories WHERE slug = $1 LIMIT 1",
    ["web-full-stack-development"],
  );
  const categoryId = catRes.rows[0]?.id ?? null;
  const plainBody = htmlToPlainText(INITIAL_POST_HTML);
  const readingMinutes = estimateReadingMinutes(INITIAL_POST_HTML);

  const inserted = await client.query<{ id: number }>(
    `INSERT INTO blog_posts (
      slug, title, excerpt, body, body_html, featured_image_url, featured_image_alt,
      category_id, status, seo_title, seo_description, canonical_url, og_image_url,
      author_name, author_bio, reading_minutes, content_version, published_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7,
      $8, 'published', $9, $10, $11, $12,
      'Zain Saeed', $13, $14, 1, NOW()
    ) ON CONFLICT (slug) DO NOTHING RETURNING id`,
    [
      INITIAL_POST_SLUG,
      INITIAL_POST_TITLE,
      INITIAL_POST_EXCERPT,
      plainBody,
      INITIAL_POST_HTML,
      INITIAL_POST_COVER,
      INITIAL_POST_COVER_ALT,
      categoryId,
      INITIAL_POST_SEO_TITLE,
      INITIAL_POST_SEO_DESC,
      `/blog/${INITIAL_POST_SLUG}`,
      INITIAL_POST_COVER,
      "Software Engineer specializing in mobile apps (Flutter & Android Kotlin), full-stack web admin backends, and micro-SaaS products.",
      readingMinutes,
    ],
  );

  const postId = inserted.rows[0]?.id;
  if (!postId) return;

  const tags: Array<[string, string]> = [
    ["nextjs-16", "Next.js 16"],
    ["hostinger", "Hostinger"],
    ["turbopack", "Turbopack"],
    ["webpack", "Webpack"],
    ["nodejs", "Node.js"],
  ];

  for (const [slug, name] of tags) {
    await client.query(
      `INSERT INTO blog_tags (slug, name)
       SELECT $1, $2 WHERE NOT EXISTS (SELECT 1 FROM blog_tags WHERE slug = $1)`,
      [slug, name],
    );
    const tagRow = await client.query<{ id: number }>("SELECT id FROM blog_tags WHERE slug = $1 LIMIT 1", [slug]);
    const tagId = tagRow.rows[0]?.id;
    if (tagId) {
      await client.query(
        `INSERT INTO blog_post_tags (post_id, tag_id)
         SELECT $1, $2 WHERE NOT EXISTS (SELECT 1 FROM blog_post_tags WHERE post_id = $1 AND tag_id = $2)`,
        [postId, tagId],
      );
    }
  }

  await client.query(
    `INSERT INTO blog_post_revisions (post_id, version, title, slug, excerpt, body_html, meta)
     VALUES ($1, 1, $2, $3, $4, $5, $6::jsonb)`,
    [
      postId,
      INITIAL_POST_TITLE,
      INITIAL_POST_SLUG,
      INITIAL_POST_EXCERPT,
      INITIAL_POST_HTML,
      JSON.stringify({ seoTitle: INITIAL_POST_SEO_TITLE, seoDescription: INITIAL_POST_SEO_DESC }),
    ],
  );
}
