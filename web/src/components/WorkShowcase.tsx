"use client";

import Link from "next/link";
import { CategoryGlyph } from "@/components/brand/CategoryGlyph";
import { ProjectBanner } from "@/components/ProjectBanner";
import { Reveal } from "@/components/motion/Reveal";
import { resolveCategory } from "@/lib/project-taxonomy";
import { isProjectLink, projectStoreLabel } from "@/lib/url";

export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  workContext?: string | null;
  categoryIcon?: string | null;
  needsGroupReview?: number | null;
  typeSlugs?: string[] | null;
  description?: string | null;
  coverUrl?: string | null;
  thumbnailUrl?: string | null;
  videoUrl?: string | null;
  videoPosterUrl?: string | null;
  showcaseMode?: string | null;
  showcaseAutoplay?: number | null;
  slideshowIntervalMs?: number | null;
  imageFit?: string | null;
  bannerAspect?: string | null;
  scrollPreview?: number | null;
  showcaseImageOrder?: string[] | null;
  isFeatured?: number | null;
  technologies?: string[] | null;
  previewStyle?: string | null;
  screenshots?: Array<{ url: string; alt?: string | null; isCover?: boolean }> | null;
  liveLink?: string | null;
  playStoreLink?: string | null;
  githubLink?: string | null;
};

export function ProjectCard({
  p,
  featured = false,
}: {
  p: WorkItem;
  featured?: boolean;
}) {
  const tech = (p.technologies || []).slice(0, featured ? 6 : 5);
  const cat = resolveCategory(p.category, p.categoryIcon);
  return (
    <article className={`pg-card ${featured ? "is-featured" : ""}`}>
      <Link href={`/portfolio/${p.slug}`} className="pg-media">
        <ProjectBanner
          title={p.title}
          category={p.category}
          coverUrl={p.coverUrl}
          thumbnailUrl={p.thumbnailUrl}
          videoUrl={p.videoUrl}
          videoPosterUrl={p.videoPosterUrl}
          showcaseMode={p.showcaseMode}
          showcaseAutoplay={p.showcaseAutoplay}
          slideshowIntervalMs={p.slideshowIntervalMs}
          imageFit={p.imageFit}
          bannerAspect="16/10"
          scrollPreview={p.scrollPreview}
          showcaseImageOrder={p.showcaseImageOrder}
          screenshots={p.screenshots}
          size="md"
        />
      </Link>
      <div className="pg-body">
        <p className="pg-cat">
          <CategoryGlyph icon={cat.icon} size={12} />
          <span>{cat.label}</span>
        </p>
        <h3>
          <Link href={`/portfolio/${p.slug}`}>{p.title}</Link>
        </h3>
        {tech.length ? (
          <ul className="pg-tech">
            {tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : null}
        {p.description ? <p className="pg-desc">{p.description}</p> : null}
        <div className="pg-actions">
          <Link className="pg-cta" href={`/portfolio/${p.slug}`}>
            View case study <span aria-hidden>→</span>
          </Link>
          <ProjectLinks project={p} />
        </div>
      </div>
    </article>
  );
}

function ProjectLinks({ project }: { project: WorkItem }) {
  const links = [
    isProjectLink(project.liveLink) ? { url: project.liveLink, label: "Live" } : null,
    isProjectLink(project.playStoreLink) ? { url: project.playStoreLink, label: projectStoreLabel(project.playStoreLink) } : null,
    isProjectLink(project.githubLink, "githubLink") ? { url: project.githubLink, label: "GitHub" } : null,
  ];
  if (!links.some(Boolean)) return null;
  return (
    <div className="pg-ext">
      {links.map((link) => link && (
        <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden>↗</span></a>
      ))}
    </div>
  );
}

export function WorkShowcase({ projects }: { projects: WorkItem[] }) {
  if (!projects.length) return null;
  const featured = projects.filter((project) => Number(project.isFeatured) === 1);
  const entries = featured.length ? featured : projects.slice(0, 6);

  return (
    <section className="home-section home-work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="home-section-head work-index-heading">
          <div>
            <p className="mono-label"><span>01</span> Portfolio</p>
            <h2 id="work-title">Selected work</h2>
          </div>
          <Link className="text-link" href="/projects">All projects <span aria-hidden>↗</span></Link>
        </div>
        <ol className="work-index">
          {entries.map((project, index) => (
            <li key={project.slug}>
              <Reveal className="work-index-row" delay={Math.min(index * 0.045, 0.18)}>
                <span className="work-index-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                <div className="work-index-copy">
                  <p className="mono-label">{resolveCategory(project.category, project.categoryIcon).label}</p>
                  <h3><Link href={`/portfolio/${project.slug}`}>{project.title} <span aria-hidden>↗</span></Link></h3>
                  {project.description ? <p>{project.description}</p> : null}
                  <ProjectLinks project={project} />
                </div>
                <div className="work-index-preview">
                  <ProjectBanner {...project} bannerAspect="16/10" size={index === 0 ? "md" : "sm"} />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
