import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LahoreClock } from "@/components/TimeZoneHelper";

const DEFAULT_BADGE = "Available for Remote Contracts & Freelance Projects";
const DEFAULT_HEADLINE = "Software Engineer";
const DEFAULT_GREETING = "Hi, I'm Zain Saeed";
const DEFAULT_SPECIALIZATION = "Specializing in Native Android, Flutter & Web Applications";
const DEFAULT_SUBHEADLINE =
  "I build and improve mobile applications and web platforms for startups and businesses. My core expertise is native Android development with Kotlin, supported by Flutter, React Native and modern web technologies. I bring over four years of professional experience to production applications, from secure media playback to business workflows.";

export function HeroStage({
  avatarUrl,
  linkedinUrl,
  badge,
  badgeEnabled,
  greeting,
  headline,
  subheadline,
  statYears,
  projectCount,
}: {
  avatarUrl?: string | null;
  linkedinUrl?: string;
  badge?: string | null;
  badgeEnabled: boolean;
  greeting?: string | null;
  headline?: string | null;
  subheadline?: string | null;
  statApps?: number | null;
  statYears?: number | null;
  statSatisfaction?: number | null;
  projectCount: number;
}) {
  const rawPortrait = avatarUrl?.trim();
  const portrait = !rawPortrait || rawPortrait === "/Profile.webp" ? "/profile-studio.jpg" : rawPortrait;
  const customPortrait = portrait !== "/profile-studio.jpg";
  const badgeText = badge?.trim() || DEFAULT_BADGE;
  const heroGreeting = greeting?.trim() || DEFAULT_GREETING;
  const heroTitle = headline?.trim() || DEFAULT_HEADLINE;
  const heroLead = subheadline?.trim() || DEFAULT_SUBHEADLINE;
  const yearsLabel = statYears && statYears >= 4 ? `${statYears}+` : "4+";
  const projectsLabel = projectCount > 0 ? String(projectCount) : "10";

  return (
    <section className="home-hero container" aria-labelledby="hero-title">
      <div className="home-hero-copy">
        {badgeEnabled ? (
          <p className="hero-availability mono-label">
            <i aria-hidden />
            {badgeText}
          </p>
        ) : null}
        <p className="hero-name">{heroGreeting}</p>
        <h1 id="hero-title">{heroTitle}</h1>
        <p className="hero-stack">{DEFAULT_SPECIALIZATION}</p>
        <p className="home-hero-lead">{heroLead}</p>
        <div className="home-actions page-actions">
          <Link className="btn" href="/contact">
            Discuss Your Project <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden />
          </Link>
          <Link className="btn btn-secondary" href="#work">
            View My Work <ArrowDown size={20} strokeWidth={1.8} aria-hidden />
          </Link>
        </div>
      </div>

      <figure className="hero-margin hero-portrait-orbit">
        <div className="hero-art-stage">
          <svg className="hero-art-ring" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="192" className="hero-ring-outer" />
            <circle cx="200" cy="200" r="176" className="hero-ring-dashed" />
            <path d="M200 4v18M200 378v18M4 200h18M378 200h18" className="hero-ring-ticks" />
            <circle cx="64" cy="64" r="5" className="hero-ring-node" />
            <circle cx="336" cy="336" r="4" className="hero-ring-node" />
          </svg>
          <div className="hero-portrait-sphere">
            <Image
              className="hero-photo"
              src={portrait}
              unoptimized={customPortrait}
              alt="Zain Saeed — Software Engineer and Mobile Application Developer in Lahore, Pakistan"
              fill
              preload
              sizes="(max-width: 639px) 78vw, (max-width: 1023px) 34vw, 360px"
            />
          </div>
        </div>
        <figcaption className="hero-portrait-caption">
          <div>
            <strong>Zain Saeed</strong>
            <span>Native Android, Flutter &amp; Web Applications</span>
          </div>
          <p className="mono-label">
            <LahoreClock />
          </p>
          {linkedinUrl ? (
            <a
              className="hero-profile-link"
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </a>
          ) : null}
        </figcaption>
      </figure>

      <ul className="proof-strip tw:tabular-nums" aria-label="Career highlights">
        <li>
          <strong>{yearsLabel}</strong>
          <span>years of professional experience</span>
        </li>
        <li>
          <strong>{projectsLabel}</strong>
          <span>portfolio projects</span>
        </li>
        <li>
          <strong>10K+</strong>
          <span>downloads on Campus Insight</span>
        </li>
      </ul>
    </section>
  );
}
