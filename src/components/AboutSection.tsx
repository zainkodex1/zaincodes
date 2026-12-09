import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const bio = "I’m a full-stack and mobile developer at Kodex Technologies in Lahore. I work remotely with clients and teams worldwide. My background is in native Android and Flutter, and I build the Node.js APIs and Next.js interfaces those apps need.";

export function AboutSection({ introText, company, location, hasResume }: {
  introText?: string | null;
  company?: string | null;
  location?: string | null;
  hasResume: boolean;
}) {
  const cmsBio = introText?.startsWith("Mobile Application Developer with 3+ years of experience") ? null : introText?.trim();

  return (
    <section className="home-section" id="about" aria-labelledby="about-title">
      <div className="container about-pull">
        <div className="home-section-head">
          <p className="mono-label">About</p>
          <h2 id="about-title">From the interface to the API</h2>
        </div>
        <div className="home-section-copy">
          <p className="about-pullquote">{cmsBio || bio}</p>
          <p>I’ve shipped apps for learners, hotel teams, and people using healthcare and payment services. I have a BSc in Computer Science from Superior University.</p>
          <dl className="about-facts">
            <div><dt className="mono-label">Based in</dt><dd>{location || "Lahore, Pakistan"}</dd></div>
            <div><dt className="mono-label">Currently at</dt><dd>{company?.split(",")[0] || "Kodex Technologies"}</dd></div>
          </dl>
          <div className="home-actions tw:flex tw:flex-wrap tw:items-center tw:gap-x-4 tw:gap-y-2">
            {hasResume ? <a className="text-link" href="/api/resume">Download resume <span aria-hidden>↗</span></a> : null}
            <Link className="text-link" href="/about">More about me <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden /></Link>
            <Link className="text-link" href="/contact">Get in touch <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
