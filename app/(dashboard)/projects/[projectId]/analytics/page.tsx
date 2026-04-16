"use client";

import { BarChart3 } from "lucide-react";
import { use } from "react";

import { ProjectTabsNav } from "@/components/dashboard/project-tabs-nav";
import { EmptyState } from "@/components/ui/empty-state";

export default function ProjectAnalyticsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId: resolvedProjectId } = use(params);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Project analytics</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Analytics
        </h1>
      </div>
      <ProjectTabsNav projectId={resolvedProjectId} activeTab="analytics" />
      <EmptyState
        icon={BarChart3}
        title="Analytics available after first publish"
        description="Once your package ships to npm, Gliforge will surface release and usage signals here."
      />
    </div>
  );
}
