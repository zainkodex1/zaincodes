import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroStage } from "@/components/HeroStage";
import { HowIWork } from "@/components/HowIWork";
import { JourneySection } from "@/components/JourneySection";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { SkillsShowcase } from "@/components/SkillsShowcase";
import { WorkShowcase } from "@/components/WorkShowcase";
import { getHomeContent, listPublishedProjects, listPublishedServices } from "@/lib/content";
import { StructuredData } from "@/components/StructuredData";
import { SITE_URL } from "@/lib/site";
import { selectFeaturedWork } from "@/lib/project-editorial";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "ZainCodes — Full-Stack Software Engineer | Mobile, Web & Custom Apps" },
  description:
    "Hire Zain Saeed, a Full-Stack Software Engineer building mobile apps (Android & Flutter), React/Next.js web platforms, desktop tools, and custom software remotely worldwide.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  let content: Awaited<ReturnType<typeof getHomeContent>> = {
    hero: null,
    about: null,
    contact: null,
    settings: null,
    social: [],
    resume: null,
    skills: [],
    experience: [],
    education: [],
    featuredProjects: [],
  } as unknown as Awaited<ReturnType<typeof getHomeContent>>;
  let projects: Awaited<ReturnType<typeof listPublishedProjects>> = [];
  let services: Awaited<ReturnType<typeof listPublishedServices>> = [];
  try {
    content = await getHomeContent();
    projects = await listPublishedProjects();
    services = await listPublishedServices();
  } catch {
    // Keep homepage renderable if local DB is warming or locked.
  }
  const hero = content.hero;
  const about = content.about;
  const featuredWork = selectFeaturedWork(projects);
  const linkedin = content.social.find((profile) =>
    profile.name.trim().toLowerCase() === "linkedin" && /^https?:\/\//i.test(profile.url),
  )?.url || "https://www.linkedin.com/in/zainsaeeddeveloper/";

  return (
    <main className="portfolio-home">
      <StructuredData data={{ "@context": "https://schema.org", "@type": "ItemList",
        itemListElement: featuredWork.map(({ slug, title }, index) => ({
          "@type": "ListItem", position: index + 1, name: title, url: `${SITE_URL}/portfolio/${slug}`,
        })),
      }} />
      <HeroStage
        badge={hero?.badge}
        badgeEnabled={hero?.badgeEnabled == null ? true : Number(hero.badgeEnabled) !== 0}
        headline={hero?.title}
        subheadline={hero?.description}
        avatarUrl={hero?.avatarUrl}
        linkedinUrl={linkedin}
        projectCount={projects.length}
      />

      <WorkShowcase projects={featuredWork} />
      <ServicesShowcase
        services={services.map((s) => ({
          slug: s.slug,
          title: s.title,
          summary: s.summary,
          href: s.href || null,
        }))}
      />
      <SkillsShowcase categories={content.skills || []} />
      <JourneySection experience={content.experience || []} education={content.education || []} projects={projects} />
      <HowIWork />

      <AboutSection
        introText={about?.introText}
        location={about?.location || content.contact?.location}
        company={about?.company}
        hasResume={Boolean(content.resume)}
      />

      <ContactSection
        email={content.contact?.email || "iamzainofficial4211@gmail.com"}
        phone={content.contact?.phone || "+92-304-9057852"}
        location={content.contact?.location || "Lahore, Pakistan"}
        whatsapp={content.settings?.whatsappE164 || content.contact?.phone || "+92-304-9057852"}
        social={content.social?.length ? content.social.map((s) => ({ name: s.name, url: s.url, icon: s.icon })) : [
          { name: "GitHub", url: "https://github.com/zainsaeed111" },
          { name: "LinkedIn", url: "https://www.linkedin.com/in/zainsaeeddeveloper/" },
          { name: "Instagram", url: "https://www.instagram.com/zain__world" },
        ]}
      />
    </main>
  );
}
