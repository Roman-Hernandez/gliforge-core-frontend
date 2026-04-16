"use client";

import { ProjectCard } from "@/components/dashboard/project-card";
import { useProjects } from "@/lib/hooks/use-projects";
import Link from "next/link";

export default function ProjectsPage() {
  const { projects } = useProjects();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-text-tertiary">Projects</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
            All icon libraries
          </h1>
        </div>
        <Link
          href="/projects/new"
          className="inline-flex h-11 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-accent-foreground shadow-glow transition hover:bg-accent-hover"
        >
          New project
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
