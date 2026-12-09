import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LahoreClock } from "@/components/TimeZoneHelper";

export function HeroStage({
  avatarUrl, linkedinUrl, badge, badgeEnabled, projectCount,
}: {
  avatarUrl?: string | null;
  linkedinUrl?: string;
  badge?: string | null;
  badgeEnabled: boolean;
  projectCount: number;
}) {
  const portrait = avatarUrl || "/Profile.webp";
  const customPortrait = portrait !== "/Profile.webp";
  return (
    <section className="home-hero container" aria-labelledby="hero-title">
      <div className="home-hero-copy">
        {badgeEnabled && badge?.trim() !== "" ? (
          <p className="hero-availability mono-label"><i aria-hidden />{badge?.trim() || "Available for new mobile projects"}</p>
        ) : null}
        <p className="hero-name">Hi, I&apos;m Zain Saeed</p>
        <h1 id="hero-title">Full-Stack Developer for Mobile &amp; Web Apps</h1>
        <p className="hero-stack">Flutter - Android (Kotlin) - React / Next.js - Node.js</p>
        <p className="home-hero-lead">
          Full-stack developer in Lahore, Pakistan, building Flutter and native Android apps plus React/Next.js web platforms. Campus Insight II passed 10,000+ installs on Google Play.
        </p>
        <div className="home-actions page-actions">
          <Link className="btn" href="/contact">Start a project <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden /></Link>
          <Link className="btn btn-secondary" href="#work">View selected work <ArrowDown size={20} strokeWidth={1.8} aria-hidden /></Link>
        </div>
      </div>
      <figure className="hero-margin portrait-card">
        <div className="portrait-frame">
          <Image className="hero-photo" src={portrait} unoptimized={customPortrait}
            alt="Zain Saeed - full-stack developer in Lahore, Pakistan" fill preload
            sizes="(max-width: 639px) 85vw, (max-width: 1023px) 34vw, 390px" />
        </div>
        <figcaption>
          <div><strong>Zain Saeed</strong><span>Mobile &amp; full-stack development</span></div>
          <p className="mono-label"><LahoreClock /></p>
          {linkedinUrl ? <a className="hero-profile-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden /></a> : null}
        </figcaption>
      </figure>
      <ul className="proof-strip tw:tabular-nums" aria-label="Career highlights">
        <li><strong>10,000+</strong><span>Google Play downloads for Campus Insight II</span></li>
        <li><strong>4+</strong><span>years shipping production apps</span></li>
        {projectCount > 0 ? <li><strong>{projectCount}</strong><span>Projects in the gallery</span></li> : null}
        <li><strong>Remote</strong><span>Working with teams worldwide</span></li>
      </ul>
    </section>
  );
}
