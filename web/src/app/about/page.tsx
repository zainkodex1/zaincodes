import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JourneySection } from "@/components/JourneySection";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { getHomeContent, listPublishedProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Zain Saeed, Full-Stack & Mobile Developer",
  description: "Get to know Zain Saeed, a mobile and full-stack developer at Kodex Technologies who ships Android, Flutter, and web apps for teams around the world.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [content, projects] = await Promise.all([getHomeContent().catch(() => null), listPublishedProjects().catch(() => [])]);
  const linkedinUrl = content?.social.find((profile) => profile.name.trim().toLowerCase() === "linkedin" && /^https?:\/\//i.test(profile.url))?.url || "https://www.linkedin.com/in/zainsaeeddeveloper/";
  return (
    <main className="portfolio-home">
      <section className="section">
        <div className="container story-layout">
          <div className="page-intro">
            <p className="eyebrow">About</p>
            <h1>Zain Saeed - Full-Stack Developer for Mobile &amp; Web Apps</h1>
            <p>I’m Zain Saeed, a full-stack developer based in Lahore, Pakistan, and a Mobile Application Developer (Android &amp; Flutter) at Kodex Technologies since September 2022. I build native Android apps in Kotlin, cross-platform apps in Flutter, and web platforms in React and Next.js, backed by Node.js and Spring Boot APIs.</p>
            <p>My work includes Campus Insight II, a native Android LMS for SKANS School of Accountancy with 10,000+ downloads on Google Play, and FoxtInn, a multi-tenant hospitality platform I helped build with a team. I care about shipping software that holds up in daily use: clear architecture, honest scope, and releases that actually reach people.</p>
            <div className="page-actions"><Link className="btn" href="/contact">Start a conversation <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden /></Link>
              <a className="btn btn-secondary" href={linkedinUrl} rel="noopener noreferrer" target="_blank">LinkedIn</a></div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-photo" src={!content?.hero?.avatarUrl || content.hero.avatarUrl === "/Profile.webp" ? "/profile-studio.jpg" : content.hero.avatarUrl} alt="Zain Saeed - full-stack developer in Lahore, Pakistan" width={1200} height={1500} loading="lazy" />
            <dl className="story-facts">
              <div><dt className="mono-label">Based in</dt><dd>{content?.about?.location || "Lahore, Pakistan"}</dd></div>
              <div><dt className="mono-label">Currently</dt><dd>{content?.about?.company || "Kodex Technologies"}</dd></div>
              <div><dt className="mono-label">Education</dt><dd>BS Computer Science, Superior University Gold Campus (2019–2023)</dd></div>
              <div><dt className="mono-label">Experience</dt><dd>4+ years</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <JourneySection experience={content?.experience || []} education={content?.education || []} projects={projects} />
      <SkillsShowcase categories={content?.skills || []} />
    </main>
  );
}
