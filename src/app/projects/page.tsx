import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsIndex } from "@/components/ProjectsIndex";
import { listEnabledProjectTypes, listPublishedProjects } from "@/lib/content";
import { canonicalizeTypeSlug } from "@/lib/project-taxonomy";
import PortfolioLoading from "@/components/PortfolioLoading";

export const dynamic = "force-dynamic";

type Search = Promise<{ group?: string; type?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const sp = await searchParams;
  const group = sp.group || "";
  const type = canonicalizeTypeSlug(sp.type || "");
  const hasFilter = Boolean(group || type);
  // Filtered gallery URLs are shareable UX; keep a single indexable /projects canonical.
  return {
    title: "Android, Flutter & Web Projects | Zain Saeed",
    description:
      "Explore all nine mobile and web case studies from Zain Saeed across native Android, Flutter, React Native and SaaS platforms.",
    alternates: { canonical: "/projects" },
    robots: hasFilter ? { index: false, follow: true } : { index: true, follow: true },
  };
}

export default async function ProjectsPage({ searchParams }: { searchParams: Search }) {
  // Touch searchParams so Next keeps the route dynamic for shareable filters.
  await searchParams;

  let projects: Awaited<ReturnType<typeof listPublishedProjects>> = [];
  let types: Awaited<ReturnType<typeof listEnabledProjectTypes>> = [];
  try {
    [projects, types] = await Promise.all([listPublishedProjects(), listEnabledProjectTypes()]);
  } catch {
    projects = [];
    types = [];
  }

  return (
    <Suspense fallback={<PortfolioLoading />}>
      <ProjectsIndex
        projects={projects}
        types={types.map((t) => ({
          id: t.id,
          slug: t.slug,
          name: t.name,
          description: t.description,
          icon: t.icon,
          sortOrder: t.sortOrder,
          enabled: t.enabled,
        }))}
      />
    </Suspense>
  );
}
