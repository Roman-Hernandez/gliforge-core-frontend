"use client";

import { use } from "react";

import { ProjectTabsNav } from "@/components/dashboard/project-tabs-nav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useProject } from "@/lib/hooks/use-projects";

export default function ProjectSettingsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId: resolvedProjectId } = use(params);

  const { project } = useProject(resolvedProjectId);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Project settings</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          {project?.name ?? "Project settings"}
        </h1>
      </div>
      <ProjectTabsNav projectId={resolvedProjectId} activeTab="settings" />
      <Card className="space-y-5">
        <Input id="name" label="Project name" defaultValue={project?.name} />
        <Input id="description" label="Description" defaultValue={project?.description ?? ""} />
        <Input id="packageName" label="Package name" defaultValue={project?.packageName} disabled />
        <div className="flex justify-end">
          <Button>Save changes</Button>
        </div>
      </Card>
      <Card className="space-y-4 border-status-failed/30">
        <p className="font-medium text-text-primary">Danger zone</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary">Archive project</Button>
          <Button variant="danger">Delete project</Button>
        </div>
      </Card>
    </div>
  );
}
