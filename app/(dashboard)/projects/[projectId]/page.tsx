"use client";

import Link from "next/link";
import { FolderOpen, Grid2X2, List, Search, Upload } from "lucide-react";
import { use, useMemo, useState } from "react";

import { IconDetailPanel } from "@/components/dashboard/icon-detail-panel";
import { IconGrid } from "@/components/dashboard/icon-grid";
import { ProjectTabsNav } from "@/components/dashboard/project-tabs-nav";
import { UploadZone } from "@/components/dashboard/upload-zone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIcons } from "@/lib/hooks/use-icons";
import { useProject } from "@/lib/hooks/use-projects";

type StatusFilter = "all" | "optimized" | "pending" | "error";
type ViewMode = "grid" | "list";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId: resolvedProjectId } = use(params);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [metadataOpen, setMetadataOpen] = useState(false);

  const { project } = useProject(resolvedProjectId);
  const { icons, total, mutate: mutateIcons } = useIcons(resolvedProjectId, { limit: 100 });

  const filteredIcons = useMemo(() => {
    return icons.filter((icon) => {
      const matchesSearch =
        !searchValue ||
        icon.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        icon.filePath.toLowerCase().includes(searchValue.toLowerCase());
      const matchesStatus = statusFilter === "all" ? true : icon.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [icons, searchValue, statusFilter]);

  const selectedIcon =
    filteredIcons.find((icon) => icon.id === selectedIconId) ?? filteredIcons[0] ?? null;

  return (
    <div className="-mx-4 -my-6 flex min-h-[calc(100vh-3rem)] flex-col md:-mx-6">
      <div className="border-b border-white/6 bg-background-primary/70 px-6 py-6 backdrop-blur-xl">
        <header className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-sm text-text-secondary">
              <Link href="/projects" className="transition hover:text-text-primary">
                Projects
              </Link>{" "}
              / <span className="text-text-primary">{project?.name ?? "Project"}</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-semibold tracking-[-0.05em] text-text-primary">
                {project?.name ?? "Loading project"}
              </h1>
              <Badge variant={project?.status === "active" ? "published" : "draft"}>
                {project?.status === "active" ? "Production ready" : project?.status ?? "draft"}
              </Badge>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
              {project?.description ??
                "Central icon library for your product surfaces, ready for upload, versioning and npm publishing."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/projects/${resolvedProjectId}/settings`}
              className="inline-flex h-10 items-center justify-center rounded-md bg-background-tertiary px-4 text-sm font-medium text-text-primary transition hover:bg-white/6"
            >
              Settings
            </Link>
            <Link
              href={`/projects/${resolvedProjectId}/versions`}
              className="inline-flex h-10 items-center justify-center rounded-md bg-background-tertiary px-4 text-sm font-medium text-text-primary transition hover:bg-white/6"
            >
              New version
            </Link>
          </div>
        </header>

        <div className="mt-8">
          <ProjectTabsNav projectId={resolvedProjectId} activeTab="icons" />
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <section className="min-w-0 flex-1 px-6 py-8">
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl bg-background-secondary p-3 lg:flex-row lg:items-center">
            <div className="flex min-w-0 flex-1 flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative min-w-0 flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-tertiary" />
                <input
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search icons..."
                  className="h-10 w-full rounded-md bg-background-primary pl-10 pr-4 text-sm text-text-primary outline-none ring-1 ring-white/6 transition placeholder:text-text-tertiary focus:ring-accent"
                />
              </div>

              <div className="flex items-center gap-2 rounded-md bg-background-tertiary p-1">
                {([
                  { value: "all", label: "All" },
                  { value: "optimized", label: "Ready" },
                  { value: "pending", label: "Processing" },
                ] as const).map((filter) => (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setStatusFilter(filter.value)}
                    className={
                      statusFilter === filter.value
                        ? "rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground"
                        : "rounded-md px-3 py-1.5 text-xs text-text-secondary transition hover:text-text-primary"
                    }
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1 rounded-md bg-background-tertiary p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={
                    viewMode === "grid"
                      ? "grid size-8 place-items-center rounded-md bg-accent/14 text-accent"
                      : "grid size-8 place-items-center rounded-md text-text-tertiary transition hover:text-text-primary"
                  }
                  aria-label="Grid view"
                >
                  <Grid2X2 className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={
                    viewMode === "list"
                      ? "grid size-8 place-items-center rounded-md bg-accent/14 text-accent"
                      : "grid size-8 place-items-center rounded-md text-text-tertiary transition hover:text-text-primary"
                  }
                  aria-label="List view"
                >
                  <List className="size-4" />
                </button>
              </div>

              <div className="text-xs text-text-tertiary">
                {searchValue || statusFilter !== "all" ? filteredIcons.length : total} icons
              </div>

              <Button onClick={() => setUploadOpen(true)} size="sm">
                <Upload className="size-4" />
                Upload icons
              </Button>
            </div>
          </div>

          {viewMode === "list" ? (
            <div className="space-y-2">
              {filteredIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => {
                    setSelectedIconId(icon.id);
                    setMetadataOpen(true);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition ${
                    selectedIconId === icon.id
                      ? "bg-background-secondary text-text-primary"
                      : "bg-transparent text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FolderOpen className="size-4" />
                    <span className="font-mono text-sm">{icon.name}.svg</span>
                  </div>
                  <Badge
                    variant={
                      icon.status === "optimized"
                        ? "published"
                        : icon.status === "error"
                          ? "failed"
                          : "building"
                    }
                  >
                    {icon.status}
                  </Badge>
                </button>
              ))}
            </div>
          ) : (
            <IconGrid
              icons={filteredIcons}
              activeIconId={selectedIcon?.id}
              onActiveChange={(icon) => {
                setSelectedIconId(icon.id);
                setMetadataOpen(true);
              }}
            />
          )}
        </section>

      </div>

      <IconDetailPanel icon={selectedIcon} open={metadataOpen} onClose={() => setMetadataOpen(false)} />

      <UploadZone
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        projectId={resolvedProjectId}
        onUploaded={() => void mutateIcons()}
      />
    </div>
  );
}
