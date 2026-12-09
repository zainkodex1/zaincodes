"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SERVICE_ORDER, getService } from "@/lib/services-content";

type Props = {
  blurb?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  social?: Array<{ name: string; url: string }>;
  hasResume?: boolean;
};

export function SiteFooter({ blurb, email, whatsapp, social = [], hasResume }: Props) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const digits = (whatsapp || "").replace(/[^\d]/g, "");
  const profiles = social.filter((item) => item.name.trim() && /^https?:\/\//i.test(item.url));
  const footerCopy = blurb?.startsWith("High-performance native Android") ? null : blurb;

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand-block">
          <BrandLogo size="sm" />
          <p>{footerCopy || "Full-stack development, native Android, and Flutter."}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="mono-label">Explore</h2>
          <div className="footer-links">
            <Link href="/projects">Projects</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact">Contact</Link>
            {hasResume ? <a href="/api/resume">Resume</a> : null}
          </div>
        </nav>
        <nav aria-label="Services">
          <h2 className="mono-label">Services</h2>
          <div className="footer-links">
            {SERVICE_ORDER.map((slug) => <Link key={slug} href={`/services/${slug}`}>{getService(slug)?.title}</Link>)}
          </div>
        </nav>
        <div>
          <h2 className="mono-label">Connect</h2>
          <div className="footer-links">
            {email ? <a href={`mailto:${email}`}>Email <span aria-hidden>↗</span></a> : null}
            {digits ? <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden>↗</span></a> : null}
            {profiles.map((profile) => (
              <a key={profile.url} className="footer-social-btn" href={profile.url} target="_blank" rel="noopener noreferrer">
                {profile.name} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom mono-label">
        <span>© {new Date().getFullYear()} Zain Saeed</span>
      </div>
    </footer>
  );
}
