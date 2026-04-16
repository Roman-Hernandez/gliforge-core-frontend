"use client";

import Link from "next/link";
import { FolderPlus } from "lucide-react";

import { ProjectCard } from "@/components/dashboard/project-card";
import { StatsCard } from "@/components/dashboard/stats-card";
import { EmptyState } from "@/components/ui/empty-state";
import { useProjects } from "@/lib/hooks/use-projects";

export default function DashboardHomePage() {
  const { projects } = useProjects();

  const totalIcons = projects.reduce((total, project) => total + project.iconCount, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium text-text-tertiary">Dashboard home</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">Projects</h1>
        </div>
        <Link
          href="/projects/new"
          className="inline-flex h-11 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-accent-foreground shadow-glow transition hover:bg-accent-hover"
        >
          New project
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard title="Total projects" value={String(projects.length)} meta="Across your active workspace" />
        <StatsCard title="Total icons" value={String(totalIcons)} meta="Optimized assets tracked by the backend" />
        <StatsCard
          title="Last published"
          value={projects[0]?.latestVersion ?? "none"}
          meta="Most recent version detected in your project list"
        />
      </div>

      {projects.length ? (
        <div className="grid gap-4 xl:grid-cols-3 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FolderPlus}
          title="No projects yet"
          description="Create your first icon library to start managing SVG imports, versions and npm releases."
          action={{ label: "Create project", onClick: () => (window.location.href = "/projects/new") }}
        />
      )}
    </div>
  );
}
