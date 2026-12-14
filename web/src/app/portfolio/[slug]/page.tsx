import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCover } from "@/components/ProjectCover";
import { ProjectGallery } from "@/components/ProjectGallery";
import { TechIcon } from "@/components/brand/TechIcon";
import { arrangeProjectMedia, projectAppStoreLine, projectEditorial } from "@/lib/project-editorial";
import { getService } from "@/lib/services-content";
import { breadcrumb, OG_COVER, SITE_URL } from "@/lib/site";
import { StructuredData } from "@/components/StructuredData";
import { Reveal } from "@/components/motion/Reveal";
import { getProjectBySlug, listPublishedProjects } from "@/lib/content";
import { parseVideoUrl } from "@/lib/media";
import { defaultProjectMedia } from "@/lib/project-media";
import { categoryMetaLabel, resolveCategory } from "@/lib/project-taxonomy";
import { isProjectLink, projectStoreLabel } from "@/lib/url";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  const coverUrl = project.coverUrl || defaultProjectMedia(project)?.cover.url;
  return {
    title: `${project.title} Case Study`,
    description: project.description || project.longDescription || undefined,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      title: project.title,
      description: project.description || undefined,
      url: `/portfolio/${slug}`,
      images: coverUrl ? [coverUrl] : [OG_COVER],
    },
    twitter: { card: "summary_large_image", images: [coverUrl || OG_COVER.url] },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const all = await listPublishedProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];
  const prev = all[(idx - 1 + all.length) % all.length];
  const related = all.filter((p) => p.slug !== project.slug).slice(0, 3);

  const editorial = projectEditorial(slug);
  const bundledMedia = defaultProjectMedia(project);
  const coverUrl = project.coverUrl || project.thumbnailUrl;
  const cover = coverUrl ? { url: coverUrl } : bundledMedia?.cover ?? null;
  const screenshots = project.screenshots.filter((image, index, all) => all.findIndex(({ url }) => url === image.url) === index);
  const images = arrangeProjectMedia(slug, cover, bundledMedia
    ? [...bundledMedia.alternateCovers, ...bundledMedia.screenshots]
    : screenshots);

  const tech = (project.technologies as string[] | null) || [];
  const features = (project.features as string[] | null) || [];
  const highlights = (project.highlights as string[] | null) || [];
  const video = parseVideoUrl(project.videoUrl);
  const liveLink = isProjectLink(project.liveLink) ? project.liveLink : null;
  const storeLink = isProjectLink(project.playStoreLink) ? project.playStoreLink : editorial?.store;
  const githubLink = isProjectLink(project.githubLink, "githubLink") ? project.githubLink : null;
  // A separate App Store line in the CMS overview can supplement the primary store field.
  const appStoreLine = projectAppStoreLine(project.longDescription);
  const appStoreLink = isProjectLink(appStoreLine?.[1]) ? appStoreLine[1] : null;
  const overview = appStoreLine && appStoreLink
    ? project.longDescription?.replace(appStoreLine[0], "").trim()
    : project.longDescription;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.description,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    author: { "@id": `${SITE_URL}/#person` },
    image: new URL(project.coverUrl || bundledMedia?.cover.url || OG_COVER.url, SITE_URL).href,
    sameAs: [liveLink, storeLink, githubLink, appStoreLink].filter(Boolean),
  };

  return (
    <main className="case-study">
      <StructuredData data={jsonLd} />
      <StructuredData data={breadcrumb({ name: "Projects", path: "/projects" }, { name: project.title, path: `/portfolio/${slug}` })} />

      <div className="case-hero">
        <div className="container case-hero-grid">
          <div className="case-hero-copy">
            <Link href="/projects" className="case-back">
              <ArrowLeft size={16} strokeWidth={1.8} aria-hidden /> All projects
            </Link>
            <p className="eyebrow">{categoryMetaLabel(project.category, project.workContext)}</p>
            <h1>{project.title}</h1>
            {project.description ? <p className="case-summary">{project.description}</p> : null}
            {editorial ? <dl className="case-facts">
              <div><dt className="mono-label">Role</dt><dd>{editorial.role}</dd></div>
              <div><dt className="mono-label">Outcome</dt><dd>{editorial.outcome}</dd></div>
            </dl> : null}
            <div className="case-actions">
              {liveLink ? (
                <a className="btn" href={liveLink} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              ) : null}
              {storeLink ? (
                <a className="btn btn-secondary" href={storeLink} target="_blank" rel="noopener noreferrer">
                  {projectStoreLabel(storeLink)}
                </a>
              ) : null}
              {appStoreLink && appStoreLink !== storeLink ? (
                <a className="btn btn-secondary" href={appStoreLink} target="_blank" rel="noopener noreferrer">App Store</a>
              ) : null}
              {githubLink ? (
                <a className="btn btn-secondary" href={githubLink} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
              ) : null}
              {video ? (
                <a className="btn btn-secondary" href={video.watchUrl} target="_blank" rel="noopener noreferrer">
                  Watch video
                </a>
              ) : null}
            </div>
          </div>
          <div className="case-hero-media">
            <ProjectCover {...project} showcaseMode={video ? "video" : project.showcaseMode} size="lg" />
          </div>
        </div>
      </div>

      <div className="container case-body">
        {images.length || editorial ? (
          <section className="case-block case-gallery-section" aria-labelledby="gallery-title">
            <p className="eyebrow">Media</p>
            <h2 id="gallery-title">Project gallery</h2>
            <ProjectGallery
              images={images}
              title={project.title}
              slug={slug}
              device={editorial?.device ?? (/mobile|android|flutter/i.test(project.category) ? "phone" : "browser")}
              categoryLabel={resolveCategory(project.category, project.categoryIcon).label}
              technologies={tech}
            />
          </section>
        ) : null}
        <div className="case-grid">
          <div className="case-main">
            {overview ? (
              <Reveal>
                <section className="case-block">
                  <h2>Overview</h2>
                  <p className="case-prose">{overview}</p>
                </section>
              </Reveal>
            ) : null}

            {project.problem ? (
              <Reveal>
                <section className="case-block">
                  <h2>Problem</h2>
                  <p className="case-prose">{project.problem}</p>
                </section>
              </Reveal>
            ) : null}

            {project.solution ? (
              <Reveal>
                <section className="case-block">
                  <h2>Solution</h2>
                  <p className="case-prose">{project.solution}</p>
                </section>
              </Reveal>
            ) : null}

            {features.length ? (
              <Reveal>
                <section className="case-block">
                  <h2>Features</h2>
                  <ul className="case-list">
                    {features.map((f) => (
                      <li key={f}><Check size={16} strokeWidth={1.8} aria-hidden />{f}</li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            ) : null}

            {project.architecture ? (
              <Reveal>
                <section className="case-block">
                  <h2>Architecture</h2>
                  <p className="case-prose">{project.architecture}</p>
                </section>
              </Reveal>
            ) : null}

            {video ? (
              <Reveal>
                <section className="case-block">
                  <h2>Video</h2>
                  <div className="case-gallery-wrap">
                    {video.canEmbed && video.embedUrl && video.provider !== "direct" ? (
                      <div className="video-embed-frame">
                        <iframe
                          src={video.embedUrl}
                          title={`${project.title} video`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    ) : video.provider === "direct" && video.embedUrl ? (
                      <video
                        src={video.embedUrl}
                        controls
                        playsInline
                        poster={project.videoPosterUrl || project.coverUrl || undefined}
                        style={{ width: "100%", borderRadius: 12 }}
                      />
                    ) : (
                      <a className="btn" href={video.watchUrl} target="_blank" rel="noopener noreferrer">
                        Open video
                      </a>
                    )}
                  </div>
                </section>
              </Reveal>
            ) : null}
          </div>

          <aside className="case-aside">
            {tech.length ? (
              <Reveal>
                <div className="case-meta-card">
                  <h2>Stack</h2>
                  <div className="case-tags">
                    {tech.map((t) => (
                      <span key={t}><TechIcon name={t} size={16} />{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}

            {highlights.length ? (
              <Reveal delay={0.05}>
                <div className="case-meta-card">
                  <h2>Highlights</h2>
                  <ul className="case-list compact">
                    {highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ) : null}

            {liveLink || storeLink || appStoreLink || githubLink || video ? (
              <Reveal delay={0.08}>
                <div className="case-meta-card">
                  <h2>Links</h2>
                  <div className="case-aside-links">
                    {liveLink ? (
                      <a href={liveLink} target="_blank" rel="noopener noreferrer">
                        Live demo
                      </a>
                    ) : null}
                    {storeLink ? (
                      <a href={storeLink} target="_blank" rel="noopener noreferrer">
                        {projectStoreLabel(storeLink)}
                      </a>
                    ) : null}
                    {appStoreLink && appStoreLink !== storeLink ? (
                      <a href={appStoreLink} target="_blank" rel="noopener noreferrer">App Store</a>
                    ) : null}
                    {githubLink ? (
                      <a href={githubLink} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                    ) : null}
                    {video ? (
                      <a href={video.watchUrl} target="_blank" rel="noopener noreferrer">
                        Video
                      </a>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </aside>
        </div>

        {related.length ? (
          <section className="case-block">
            <h2>Related projects</h2>
            <div className="pg-grid" style={{ marginTop: "1rem" }}>
              {related.map((p) => (
                <article key={p.slug} className="pg-card">
                  <Link href={`/portfolio/${p.slug}`} className="pg-media">
                    <ProjectCover {...p} numeral={all.findIndex((item) => item.slug === p.slug) + 1} size="sm"
                      interactive={false} showcaseAutoplay={0} scrollPreview={0} />
                  </Link>
                  <div className="pg-body">
                    <p className="pg-cat">{resolveCategory(p.category).label}</p>
                    <h3>
                      <Link href={`/portfolio/${p.slug}`}>{p.title}</Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        <div className="case-nav">
          {prev && prev.slug !== project.slug ? (
            <Link href={`/portfolio/${prev.slug}`} className="case-nav-link">
              <span>Previous</span>
              <strong>{prev.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next && next.slug !== project.slug ? (
            <Link href={`/portfolio/${next.slug}`} className="case-nav-link next">
              <span>Next</span>
              <strong>{next.title}</strong>
            </Link>
          ) : null}
        </div>

        <div className="case-cta-band">
          <div>
            <h2>Have a similar product in mind?</h2>
            <p>Tell me about the goals, timeline, and constraints — I’ll reply with a clear next step.</p>
            {editorial ? <Link className="text-link" href={`/services/${editorial.service}`}>{getService(editorial.service)?.title}</Link> : null}
          </div>
          <Link className="btn" href="/contact">
            Start a project
          </Link>
        </div>
      </div>
    </main>
  );
}
