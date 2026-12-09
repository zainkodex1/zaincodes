import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { getHomeContent } from "@/lib/content";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";
import "./portfolio-utilities.css";
import "./project-cover.css";
import "./portfolio.css";

const display = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument", weight: "400" });
const body = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001"),
  title: {
    default: "ZainCodes — Web, Full Stack & Mobile Development",
    template: "%s | ZainCodes",
  },
  description:
    "ZainCodes builds production web platforms, full-stack systems, and Android/Flutter mobile applications with clean architecture and careful craft.",
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
  },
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
        <ThemeProvider>
          <div className="site-shell">
            <SiteHeader hasResume={hasResume} />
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
