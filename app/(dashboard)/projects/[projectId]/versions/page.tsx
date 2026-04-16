"use client";

import Link from "next/link";
import { use } from "react";

import { ProjectTabsNav } from "@/components/dashboard/project-tabs-nav";
import { VersionTable } from "@/components/dashboard/version-table";
import { Badge } from "@/components/ui/badge";
import { useProject } from "@/lib/hooks/use-projects";
import { useVersions } from "@/lib/hooks/use-versions";

export default function ProjectVersionsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId: resolvedProjectId } = use(params);

  const { project } = useProject(resolvedProjectId);
  const { versions } = useVersions(resolvedProjectId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm text-text-secondary">
            <Link href="/projects" className="hover:text-text-primary">
              Projects
            </Link>{" "}
            / <span className="text-text-primary">{project?.name ?? "Project"}</span>
          </p>
          <div className="mt-3 flex items-center gap-3">
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-text-primary">
              {project?.name ?? "Loading project"}
            </h1>
            <Badge variant={project?.status === "active" ? "published" : "draft"}>
              {project?.status ?? "draft"}
            </Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/projects/${resolvedProjectId}/settings`}
            className="inline-flex h-11 items-center justify-center rounded-sm px-4 text-sm font-medium text-text-secondary transition hover:bg-white/4 hover:text-text-primary"
          >
            Settings
          </Link>
          <Link
            href={`/projects/${resolvedProjectId}/versions`}
            className="inline-flex h-11 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-accent-foreground shadow-glow transition hover:bg-accent-hover"
          >
            Publish
          </Link>
        </div>
      </div>

      <ProjectTabsNav projectId={resolvedProjectId} activeTab="versions" />
      <VersionTable versions={versions} projectId={resolvedProjectId} />
    </div>
  );
}
