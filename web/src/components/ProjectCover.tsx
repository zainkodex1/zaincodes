import type { ComponentProps } from "react";
import { ProjectBanner } from "@/components/ProjectBanner";
import { ProjectPlaceholder } from "@/components/ProjectPlaceholder";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { projectEditorial } from "@/lib/project-editorial";
import { resolveCategory } from "@/lib/project-taxonomy";

type CoverProps = Omit<ComponentProps<typeof ProjectBanner>, "fallback" | "bannerAspect"> & {
  slug: string;
  numeral?: number;
  typeSlugs?: string[] | null;
  technologies?: string[] | null;
};

export function ProjectCover({ slug, numeral, typeSlugs, technologies, ...media }: CoverProps) {
  const device =
    projectEditorial(slug)?.device ??
    (typeSlugs?.includes("mobile-app-development") || /mobile|android|flutter/i.test(media.category || "")
      ? "phone"
      : "browser");
  const categoryLabel = media.category ? resolveCategory(media.category).label : null;

  return (
    <div className="project-cover">
      <ProjectBanner
        {...media}
        bannerAspect="16/10"
        fallback={
          <ProjectThumbnail slug={slug} title={media.title} fallback={
            <ProjectPlaceholder
              title={media.title}
              device={device}
              slot={1}
              numeral={numeral}
              categoryLabel={categoryLabel}
              technologies={technologies}
            />
          } />
        }
      />
    </div>
  );
}
