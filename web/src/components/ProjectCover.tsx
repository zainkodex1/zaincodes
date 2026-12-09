import type { ComponentProps } from "react";
import { ProjectBanner } from "@/components/ProjectBanner";
import { ProjectPlaceholder } from "@/components/ProjectPlaceholder";
import { projectEditorial } from "@/lib/project-editorial";

type CoverProps = Omit<ComponentProps<typeof ProjectBanner>, "fallback" | "bannerAspect"> & {
  slug: string;
  numeral?: number;
  typeSlugs?: string[] | null;
};

export function ProjectCover({ slug, numeral, typeSlugs, ...media }: CoverProps) {
  const device = projectEditorial(slug)?.device ??
    (typeSlugs?.includes("mobile-app-development") || /mobile|android|flutter/i.test(media.category || "") ? "phone" : "browser");

  return (
    <div className="project-cover">
      <ProjectBanner {...media} bannerAspect="16/10"
        fallback={<ProjectPlaceholder title={media.title} device={device} slot={1} numeral={numeral} />}
      />
    </div>
  );
}
