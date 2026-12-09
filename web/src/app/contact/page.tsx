import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { getHomeContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Start a Project with Zain Saeed",
  description: "Contact Zain Saeed about Android, Flutter, or full-stack web development. Share your project here, or reach out directly by email, WhatsApp, or LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getHomeContent().catch(() => null);
  return (
    <main className="portfolio-home contact-page">
      <ContactSection
        standalone
        email={content?.contact?.email || "iamzainofficial4211@gmail.com"}
        phone={content?.contact?.phone || "+92-304-9057852"}
        location={content?.contact?.location || "Lahore, Pakistan"}
        whatsapp={content?.settings?.whatsappE164 || content?.contact?.phone || "+92-304-9057852"}
        social={content?.social?.length ? content.social : [
          { name: "GitHub", url: "https://github.com/zainsaeed111" },
          { name: "LinkedIn", url: "https://www.linkedin.com/in/zainsaeeddeveloper/" },
          { name: "Instagram", url: "https://www.instagram.com/zain__world" },
        ]}
      />
    </main>
  );
}
