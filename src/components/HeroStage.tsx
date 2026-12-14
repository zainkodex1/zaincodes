import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LahoreClock } from "@/components/TimeZoneHelper";

const DEFAULT_BADGE = "Available for custom software & remote development";
const DEFAULT_HEADLINE = "Full-Stack Software Engineer";
const DEFAULT_GREETING = "Hi, I'm Zain Saeed";
const DEFAULT_SUBHEADLINE =
  "Designing and shipping production mobile apps (Android & Flutter), React/Next.js web platforms, desktop tools, and custom software with AI-assisted engineering. Working remotely worldwide—including Campus Insight II with 10,000+ Google Play installs.";

export function HeroStage({
  avatarUrl,
  linkedinUrl,
  badge,
  badgeEnabled,
  greeting,
  headline,
  subheadline,
  statApps,
  statYears,
  statSatisfaction,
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
  const yearsLabel = statYears && statYears > 0 ? `${statYears}+` : "4+";
  const deliveredLabel =
    statApps && statApps > 0 ? `${statApps}+` : projectCount > 20 ? `${projectCount}+` : "20+";
  const satisfactionLabel =
    statSatisfaction && statSatisfaction > 0 ? `${statSatisfaction}%` : "Remote";
  const satisfactionCaption =
    statSatisfaction && statSatisfaction > 0 ? "Client satisfaction & delivery" : "Working with teams worldwide";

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
        <p className="hero-stack">
          Mobile Apps (Android &amp; Flutter) · Web (React / Next.js) · Node.js · Desktop &amp; Custom Software
        </p>
        <p className="home-hero-lead">{heroLead}</p>
        <div className="home-actions page-actions">
          <Link className="btn" href="/contact">
            Start a project <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden />
          </Link>
          <Link className="btn btn-secondary" href="#work">
            View selected work <ArrowDown size={20} strokeWidth={1.8} aria-hidden />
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
              alt="Zain Saeed - full-stack, mobile, and custom software developer"
              fill
              preload
              sizes="(max-width: 639px) 78vw, (max-width: 1023px) 34vw, 360px"
            />
          </div>
        </div>
        <figcaption className="hero-portrait-caption">
          <div>
            <strong>Zain Saeed</strong>
            <span>Mobile, Web, Desktop &amp; Custom Software</span>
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
          <strong>10,000+</strong>
          <span>Google Play downloads for Campus Insight II</span>
        </li>
        <li>
          <strong>{yearsLabel}</strong>
          <span>years shipping production apps</span>
        </li>
        <li>
          <strong>{deliveredLabel}</strong>
          <span>Projects delivered across mobile &amp; web</span>
        </li>
        <li>
          <strong>{satisfactionLabel}</strong>
          <span>{satisfactionCaption}</span>
        </li>
      </ul>
    </section>
  );
}
