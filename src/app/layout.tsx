import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { getHomeContent } from "@/lib/content";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { CmsLiveSync } from "@/components/CmsLiveSync";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import { OG_COVER, SITE_NAME, SITE_URL } from "@/lib/site";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";
import "./portfolio-utilities.css";
import "./project-cover.css";
import "./portfolio.css";
import "./premium.css";

const display = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: "500", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ZainCodes — Mobile, Web, Desktop & Custom Software Developer",
    template: "%s | ZainCodes",
  },
  description:
    "Hire Zain Saeed (ZainCodes) for mobile app development (Android Kotlin & Flutter), React/Next.js web apps, desktop tools, and custom software with AI-assisted delivery.",
  keywords: [
    "Zain Saeed",
    "ZainCodes",
    "hire Android developer",
    "hire Flutter developer",
    "hire full stack developer",
    "mobile app development",
    "custom software development",
    "desktop application development",
    "web development services",
    "AI-assisted software engineering",
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/brand/icon-32.png", sizes: "32x32" }, { url: "/brand/icon-16.png", sizes: "16x16" }],
    apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  openGraph: { type: "website", siteName: SITE_NAME, images: [OG_COVER] },
  twitter: { card: "summary_large_image", images: [OG_COVER.url] },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let footerBlurb: string | null = null;
  let email: string | null = null;
  let social: Array<{ name: string; url: string }> = [];
  let whatsapp: string | null = null;
  let hasResume = false;

  try {
    const content = await getHomeContent();
    footerBlurb = content.settings?.footerBlurb || null;
    email = content.contact?.email || null;
    social = (content.social || []).map((s) => ({ name: s.name, url: s.url }));
    whatsapp = content.settings?.whatsappE164 || content.contact?.phone || null;
    hasResume = Boolean(content.resume);
  } catch {
    // DB may still be warming on first boot
  }

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Blocking inline script — prevents dark flash in light mode */}
        <script
          id="theme-boot"
          dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }}
        />
      </head>
      <body>
        <StructuredData data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Zain Saeed", url: SITE_URL,
            jobTitle: "Full-Stack, Mobile & Custom Software Developer",
            description: "Senior full-stack developer specializing in native Android (Kotlin), Flutter, React/Next.js web platforms, desktop applications, custom software, and AI-assisted development.",
            knowsAbout: [
              "Mobile App Development", "Android Development", "Kotlin", "Flutter", "Dart",
              "Full-Stack Development", "Web Development", "React", "Next.js", "Node.js", "TypeScript",
              "Custom Software Development", "Desktop Application Development", "AI-Assisted Development",
              "Cloudflare Workers", "PostgreSQL", "Firebase", "REST APIs",
            ],
            sameAs: social.map(({ url }) => url).filter((url) => /^https?:\/\//i.test(url)),
            address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" } },
          { "@type": "ProfessionalService", "@id": `${SITE_URL}/#service`, name: SITE_NAME, url: SITE_URL, founder: { "@id": `${SITE_URL}/#person` },
            serviceType: [
              "Mobile App Development", "Android App Development", "Flutter App Development",
              "Full-Stack Web Development", "Custom Software Development", "Desktop Application Development",
            ] },
          { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, publisher: { "@id": `${SITE_URL}/#person` } },
        ] }} />
        <ThemeProvider>
          <CmsLiveSync />
          <div className="site-shell">
            <SiteHeader hasResume={hasResume} social={social} />
            {children}
            <SiteFooter
              blurb={footerBlurb}
              email={email}
              whatsapp={whatsapp}
              social={social}
              hasResume={hasResume}
            />
            <WhatsAppFab e164={whatsapp} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
