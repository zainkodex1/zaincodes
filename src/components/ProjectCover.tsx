import type { ComponentProps } from "react";
import { ProjectBanner } from "@/components/ProjectBanner";
import { canonicalizeTypeSlug } from "@/lib/project-taxonomy";

type CoverProps = Omit<ComponentProps<typeof ProjectBanner>, "fallback" | "bannerAspect"> & {
  slug: string;
  numeral?: number;
  typeSlugs?: string[] | null;
  technologies?: string[] | null;
};

const architecture = [
  { label: "Client", matches: /kotlin|flutter|react\b|next\.js|^java$|^vite\b|^typescript$/i },
  { label: "API", matches: /retrofit|okhttp|dio|node\.js|nestjs|express|cloudflare workers|^rest apis$/i },
  { label: "Data", matches: /room|sqlite|postgres|^firestore$|cloudflare d1|redis|^drift$/i },
  { label: "Services", matches: /firebase|twilio|stripe|media3|onesignal|zoom sdk|checkr|^sentry$/i },
];

function Blueprint({ slug, numeral, title, category, typeSlugs, technologies }: CoverProps) {
  const types = (typeSlugs?.length ? typeSlugs : [category || ""]).map(canonicalizeTypeSlug);
  const isFullStack = types.includes("full-stack-development");
  const isMobile = types.includes("mobile-app-development");
  const isWeb = types.includes("web-development");
  const device = isFullStack || (isMobile && isWeb) ? "both" : isMobile ? "phone" : isWeb ? "browser" : "system";
  const platform = { both: "Full-stack", phone: "Mobile", browser: "Web", system: "Software" }[device];
  const stack = technologies || [];
  const stages = architecture.flatMap(({ label, matches }) => {
    const match = stack.find((technology) => matches.test(technology));
    return match ? [{ label, value: match }] : [];
  });
  const nodes = stages.length ? stages : stack.slice(0, 3).map((value) => ({ label: "Stack", value }));
  const tone = Array.from(slug).reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 4;

  return (
    <div className={`project-blueprint blueprint-tone-${tone}`}>
      <div className="blueprint-top">
        <span className="mono-label">{platform} / Published</span>
        {numeral !== undefined ? <span className="blueprint-number" aria-hidden>{String(numeral).padStart(2, "0")}</span> : null}
      </div>
      <div className={`project-cover-device device-${device}`}>
        <svg viewBox="0 0 300 138" preserveAspectRatio={device === "phone" ? "xMidYMid meet" : "none"} aria-hidden="true" focusable="false">
          {device === "phone" ? (
            <>
              <rect x="94" y="4" width="112" height="130" rx="11" />
              <path d="M131 14h38M139 123h22" />
              <path d="M89 39h5m-5 12h5m112-10h5" />
            </>
          ) : device === "system" ? (
            <path d="M42 38V16h26m164 0h26v22m0 62v22h-26m-164 0H42v-22" />
          ) : (
            <>
              <rect x={device === "both" ? "8" : "13"} y="17" width={device === "both" ? "247" : "274"} height="109" rx="4" />
              <path d="M13 32h234m-221-8h3m7 0h3m7 0h3" />
              {device === "both" ? <><rect className="blueprint-phone" x="245" y="47" width="43" height="82" rx="5" /><path d="M258 54h15m-13 68h11" /></> : null}
            </>
          )}
        </svg>
        <strong>{title}</strong>
      </div>
      {nodes.length ? (
        <ol className="blueprint-stack" aria-label="Project stack">
          {nodes.map(({ label, value }, index) => (
            <li key={`${label}-${value}-${index}`}><span>{label}</span><b>{value}</b></li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

export function ProjectCover({ slug, numeral, typeSlugs, technologies, ...media }: CoverProps) {
  return (
    <div className="project-cover">
      <ProjectBanner {...media} bannerAspect="4/3"
        fallback={<Blueprint {...media} slug={slug} numeral={numeral} typeSlugs={typeSlugs} technologies={technologies} />}
      />
    </div>
  );
}
