import Link from "next/link";
import { Box, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Project } from "@/types/api";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card variant="hover" className="h-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-lg text-text-primary">{project.name}</p>
            <p className="mt-2 font-mono text-xs text-text-tertiary">{project.packageName}</p>
          </div>
          <Badge variant={project.status === "active" ? "published" : "draft"}>{project.status}</Badge>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-md bg-background-primary p-4">
            <div className="flex items-center gap-2 text-text-secondary">
              <Box className="size-4" />
              <span className="text-sm">Icons</span>
            </div>
            <p className="mt-3 font-mono text-2xl text-text-primary">{project.iconCount}</p>
          </div>
          <div className="rounded-md bg-background-primary p-4">
            <div className="flex items-center gap-2 text-text-secondary">
              <Clock3 className="size-4" />
              <span className="text-sm">Last update</span>
            </div>
            <p className="mt-3 font-mono text-sm text-text-primary">{formatDate(project.updatedAt)}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.frameworks.map((framework) => (
            <Badge key={framework} variant={framework}>
              {framework}
            </Badge>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between text-sm text-text-secondary">
          <span>Current version</span>
          <span className="font-mono text-text-primary">{project.latestVersion ?? "draft"}</span>
        </div>
      </Card>
    </Link>
  );
}
