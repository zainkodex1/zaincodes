import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  estimateReadingMinutes,
  extractHeadings,
  htmlToPlainText,
  injectHeadingIds,
  sanitizeBlogHtml,
  slugify,
} from "@/lib/blog/sanitize";
import { runBlogSeoChecklist } from "@/lib/blog/seo-check";
import { formatAdsTxtLine, parseAdsenseClientId, splitArticleForMidSlot } from "@/lib/blog/monetization";
import { loadRepoBlogPosts, markdownOrHtmlToSafeHtml, parseRepoPostFile, validateRepoPost } from "@/lib/blog/repo-posts";

describe("blog sanitize", () => {
  it("strips scripts and event handlers from pasted HTML", () => {
    const dirty = `<p onclick="alert(1)">Hello</p><script>evil()</script><img src="/x.png" onerror="alert(2)" alt="ok">`;
    const clean = sanitizeBlogHtml(dirty);
    expect(clean).toContain("<p>");
    expect(clean).toContain("Hello");
    expect(clean).not.toContain("script");
    expect(clean).not.toContain("onclick");
    expect(clean).not.toContain("onerror");
    expect(clean).toContain('alt="ok"');
  });

  it("preserves ChatGPT-style formatting blocks", () => {
    const pasted = `<h2>Title</h2><p>Intro</p><ul><li>One</li><li>Two</li></ul><pre><code>const x = 1</code></pre><blockquote>note</blockquote>`;
    const clean = sanitizeBlogHtml(pasted);
    expect(clean).toContain("<h2>");
    expect(clean).toContain("<ul>");
    expect(clean).toContain("<pre>");
    expect(clean).toContain("<blockquote>");
  });

  it("estimates reading time", () => {
    const html = `<p>${"word ".repeat(440)}</p>`;
    expect(estimateReadingMinutes(html)).toBeGreaterThanOrEqual(2);
  });

  it("slugifies titles", () => {
    expect(slugify("Hello World!! AI Tools")).toBe("hello-world-ai-tools");
  });

  it("converts html to plain text for body storage", () => {
    expect(htmlToPlainText("<p>Hello <strong>world</strong></p>")).toContain("Hello");
    expect(htmlToPlainText("<p>Hello <strong>world</strong></p>")).not.toContain("<");
  });

  it("injects heading ids for TOC anchors", () => {
    const html = injectHeadingIds("<h2>Clean Architecture</h2><h3>Layering</h3>");
    expect(html).toMatch(/id="h-0-clean-architecture"/);
    expect(html).toMatch(/id="h-1-layering"/);
    const headings = extractHeadings(html);
    expect(headings.length).toBe(2);
    expect(headings[0].text).toBe("Clean Architecture");
  });
});

describe("blog seo checklist", () => {
  it("flags missing title and slug", () => {
    const warnings = runBlogSeoChecklist({ title: "", slug: "", bodyHtml: "<p>Hi</p>" });
    expect(warnings.some((w) => w.id === "title")).toBe(true);
    expect(warnings.some((w) => w.id === "slug")).toBe(true);
  });

  it("flags duplicate slug", () => {
    const warnings = runBlogSeoChecklist({
      title: "A reasonably long article title about engineering",
      slug: "taken-slug",
      slugTaken: true,
      bodyHtml: "<p>Content</p>",
    });
    expect(warnings.some((w) => w.id === "slug-dup")).toBe(true);
  });

  it("passes a well-formed article", () => {
    const warnings = runBlogSeoChecklist({
      title: "Shipping Clean Architecture Apps With Confidence",
      slug: "clean-architecture-apps",
      excerpt: "A practical guide for Android and full-stack delivery teams.",
      seoTitle: "Clean Architecture Apps — ZainCodes",
      seoDescription: "Practical guidance on clean architecture for Android and full-stack delivery.",
      bodyHtml: `<p>${"word ".repeat(350)}</p><h2>Structure</h2><p>${"more ".repeat(80)}</p>`,
      featuredImageUrl: "/api/media/blog/cover.webp",
      featuredImageAlt: "Architecture diagram",
    });
    const errors = warnings.filter((w) => w.severity === "error");
    expect(errors).toHaveLength(0);
  });
});

describe("blog publish visibility rules", () => {
  it("documents draft vs published visibility contract", () => {
    const statuses = {
      draft: { public: false, sitemap: false, rss: false },
      scheduledFuture: { public: false, sitemap: false, rss: false },
      published: { public: true, sitemap: true, rss: true },
    };
    expect(statuses.draft.public).toBe(false);
    expect(statuses.published.public).toBe(true);
    expect(statuses.published.sitemap).toBe(true);
  });
});

describe("blog monetization helpers", () => {
  it("normalizes valid AdSense publisher IDs and rejects invalid values", () => {
    expect(parseAdsenseClientId("ca-pub-1234567890123456")).toEqual({
      clientId: "ca-pub-1234567890123456",
      publisherId: "pub-1234567890123456",
    });
    expect(parseAdsenseClientId("pub-1234567890123456")?.clientId).toBe("ca-pub-1234567890123456");
    expect(parseAdsenseClientId("invalid-id")).toBeNull();
    expect(formatAdsTxtLine("ca-pub-1234567890123456")).toBe(
      "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n",
    );
  });

  it("splits long multi-heading HTML before the 3rd H2 for mid-article ads", () => {
    const html = "<h2>One</h2><p>A</p><h2>Two</h2><p>B</p><h2>Three</h2><p>C</p><h2>Four</h2><p>D</p>";
    const [before, after] = splitArticleForMidSlot(html);
    expect(before).toContain("<h2>Two</h2>");
    expect(before).not.toContain("<h2>Three</h2>");
    expect(after).toContain("<h2>Three</h2>");
  });
});

describe("repo-authored Markdown blog pipeline", () => {
  it("converts Markdown headings, lists, tables, and code fences cleanly", () => {
    const html = markdownOrHtmlToSafeHtml(`
Intro with **bold** and \`inline()\`.

## First Section

- Item A
- Item B

\`\`\`bash
npm run build
\`\`\`
`);
    expect(html).toContain("<h2>First Section</h2>");
    expect(html).toContain("<ul>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain("<code>inline()</code>");
    expect(html).toContain("<pre><code>npm run build</code></pre>");
  });

  it("parses frontmatter tags, SEO fields, and metadata cleanly", () => {
    const parsed = parseRepoPostFile(
      "99-sample-post.md",
      `---
title: Sample Engineering Article for Automated Blog Pipeline
slug: sample-engineering-article
excerpt: A concise summary of our automated CI/CD blog publishing pipeline with Next.js 16 and Neon Postgres.
categorySlug: web-full-stack-development
tags:
  - Next.js 16
  - CI/CD
seoTitle: Automated CI/CD Blog Publishing with Next.js 16
seoDescription: Learn how to automate Next.js 16 blog publishing from Git Markdown files into Postgres with zero manual CMS pasting.
status: draft
---

Body paragraph here.
`,
    );
    expect(parsed.slug).toBe("sample-engineering-article");
    expect(parsed.tags).toEqual(["Next.js 16", "CI/CD"]);
    expect(parsed.status).toBe("draft");
    expect(parsed.categorySlug).toBe("web-full-stack-development");
  });

  it("validates every article under web/content/posts with zero SEO or schema errors", () => {
    const webRoot = path.resolve(process.cwd());
    const { posts, contentHash } = loadRepoBlogPosts(webRoot);
    expect(posts.length).toBeGreaterThan(0);
    expect(contentHash).toMatch(/^repo-posts-[a-f0-9]{16}$/);

    const slugs = new Set<string>();
    for (const post of posts) {
      expect(slugs.has(post.slug)).toBe(false);
      slugs.add(post.slug);
      expect(validateRepoPost(post, webRoot)).toEqual([]);
    }
  });
});
