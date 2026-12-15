import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JourneySection } from "@/components/JourneySection";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { StructuredData } from "@/components/StructuredData";
import { getHomeContent, listPublishedProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Zain Saeed | Android & Mobile App Developer",
  description:
    "Zain Saeed is a software engineer in Lahore, Pakistan specializing in native Android (Kotlin), Flutter, React Native and web applications at Kodex Technologies since September 2022.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [content, projects] = await Promise.all([
    getHomeContent().catch(() => null),
    listPublishedProjects().catch(() => []),
  ]);
  const linkedinUrl =
    content?.social.find(
      (profile) => profile.name.trim().toLowerCase() === "linkedin" && /^https?:\/\//i.test(profile.url),
    )?.url || "https://www.linkedin.com/in/zainsaeeddeveloper";

  const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/about`,
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <main className="portfolio-home">
      <StructuredData data={profilePageLd} />
      <section className="section">
        <div className="container story-layout">
          <div className="page-intro">
            <p className="eyebrow">About</p>
            <h1>Zain Saeed — Software Engineer &amp; Mobile Application Developer</h1>
            <p>
              I am Zain Saeed, a software engineer based in Lahore, Pakistan, specializing in native Android and mobile
              application development. Since September 2022, I have worked at Kodex Technologies as a Mobile
              Application Developer (Android &amp; Flutter), contributing to products across education, hospitality,
              fintech, healthcare and e-commerce.
            </p>
            <p>
              My work includes secure video delivery, offline content, API integrations, payment workflows and
              multi-role business applications. I also work with React Native, Expo, React and Next.js. I use AI-assisted
              development tools with manual code review. I am available for remote contracts and freelance projects with
              international teams.
            </p>
            <div className="page-actions">
              <Link className="btn" href="/contact">
                Discuss Your Project <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden />
              </Link>
              <a className="btn btn-secondary" href={linkedinUrl} rel="noopener noreferrer" target="_blank">
                LinkedIn
              </a>
            </div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="hero-photo"
              src={
                !content?.hero?.avatarUrl || content.hero.avatarUrl === "/Profile.webp"
                  ? "/profile-studio.jpg"
                  : content.hero.avatarUrl
              }
              alt="Zain Saeed — Software Engineer and Mobile Application Developer in Lahore, Pakistan"
              width={1200}
              height={1500}
              loading="lazy"
            />
            <dl className="story-facts">
              <div>
                <dt className="mono-label">Based in</dt>
                <dd>{content?.about?.location || "Lahore, Pakistan"}</dd>
              </div>
              <div>
                <dt className="mono-label">Currently</dt>
                <dd>Mobile Application Developer (Android &amp; Flutter) · Kodex Technologies</dd>
              </div>
              <div>
                <dt className="mono-label">Tenure</dt>
                <dd>September 2022 – Present</dd>
              </div>
              <div>
                <dt className="mono-label">Education</dt>
                <dd>BS Computer Science, Superior University, 2019–2023</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <JourneySection experience={content?.experience || []} education={content?.education || []} projects={projects} />
      <SkillsShowcase categories={content?.skills || []} />
    </main>
  );
}
