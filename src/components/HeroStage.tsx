import Link from "next/link";
import { LahoreClock } from "@/components/TimeZoneHelper";

export function HeroStage({
  avatarUrl,
  linkedinUrl,
  badge,
  badgeEnabled,
}: {
  avatarUrl?: string | null;
  linkedinUrl?: string;
  badge?: string | null;
  badgeEnabled: boolean;
}) {
  return (
    <section className="home-hero container" aria-labelledby="hero-title">
      <div className="home-hero-copy">
        <p className="hero-name">Zain Saeed</p>
        <h1 id="hero-title">
          <span>Full-Stack Developer,</span>{" "}
          <span>Android &amp; mobile specialist</span>
        </h1>
        <p className="home-hero-lead">
          I build with Kotlin, Flutter and Node.js, with apps shipped to Google Play and the App Store and 10,000+ downloads for Campus Insight II.
        </p>
        <div className="home-actions tw:flex tw:flex-wrap tw:items-center tw:gap-x-4 tw:gap-y-2">
          <Link className="btn" href="#work">View selected work <span aria-hidden>↘</span></Link>
          <Link className="btn btn-secondary" href="#contact">Hire me</Link>
        </div>
      </div>
      <aside className="hero-margin" aria-label="Portrait and location">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-photo" src={avatarUrl || "/Profile.webp"} alt="Zain Saeed" width={1200} height={1200} fetchPriority="high" />
        <div className="hero-margin-notes mono-label">
          <LahoreClock />
          <span>Remote, worldwide</span>
          {badgeEnabled && badge?.trim() ? <span className="hero-availability"><i aria-hidden />{badge.trim()}</span> : null}
        </div>
        {linkedinUrl ? (
          <a className="hero-profile-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden>↗</span>
          </a>
        ) : null}
      </aside>
      <ul className="proof-strip tw:tabular-nums" aria-label="Career highlights">
        <li><strong>10,000+</strong><span>Google Play downloads for Campus Insight II</span></li>
        <li><strong>4+</strong><span>years shipping production apps</span></li>
        <li><strong>Android · Flutter · Node.js · Next.js</strong><span>Core stack</span></li>
        <li><strong>Remote</strong><span>Working with teams worldwide</span></li>
      </ul>
    </section>
  );
}
