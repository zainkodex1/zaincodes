import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const primaryBio =
  "I am Zain Saeed, a Mobile Application Developer specializing in Native Android (Kotlin/Java) and Flutter, available remotely for international teams. Since September 2022, I have worked at Kodex Technologies as a Mobile Application Developer (Android & Flutter), shipping production apps across education, hospitality, fintech, healthcare, and e-commerce.";

const secondaryBio =
  "My work focuses on reliable Android and Flutter products—covering secure video delivery (Media3/ExoPlayer), offline-first storage, REST APIs, payment workflows, and multi-role business apps. I am available remotely worldwide for full-time roles, contracts, and freelance projects.";

export function AboutSection({
  introText,
  company,
  location,
  hasResume,
}: {
  introText?: string | null;
  company?: string | null;
  location?: string | null;
  hasResume: boolean;
}) {
  const normalized = introText?.trim() || "";
  const isLegacy = normalized.startsWith("Mobile Application Developer with 3+ years of experience");
  const paragraphs = !normalized || isLegacy ? [primaryBio, secondaryBio] : normalized.split(/\n{2,}/);

  return (
    <section className="home-section" id="about" aria-labelledby="about-title">
      <div className="container about-pull">
        <div className="home-section-head">
          <p className="mono-label">About</p>
          <h2 id="about-title">Android &amp; Flutter mobile engineering</h2>
        </div>
        <div className="home-section-copy">
          <p className="about-pullquote">{paragraphs[0]}</p>
          {paragraphs.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <dl className="about-facts">
            <div>
              <dt className="mono-label">Availability</dt>
              <dd>{location || "Available Remotely (Worldwide)"}</dd>
            </div>
            <div>
              <dt className="mono-label">Role</dt>
              <dd>Mobile Application Developer (Android &amp; Flutter) · {company?.split(",")[0] || "Kodex Technologies"}</dd>
            </div>
            <div>
              <dt className="mono-label">Education</dt>
              <dd>BS Computer Science, Superior University, 2019–2023</dd>
            </div>
          </dl>
          <div className="home-actions tw:flex tw:flex-wrap tw:items-center tw:gap-x-4 tw:gap-y-2">
            {hasResume ? (
              <a className="text-link" href="/api/resume">
                Download resume <span aria-hidden>↗</span>
              </a>
            ) : null}
            <Link className="text-link" href="/about">
              More about me <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </Link>
            <Link className="text-link" href="/contact">
              Discuss your project <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
