"use client";

import { ExternalLink, Rocket } from "lucide-react";
import { useMemo, useState } from "react";

import { BuildProgress } from "@/components/dashboard/build-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { createVersion } from "@/lib/hooks/use-versions";
import { formatDate } from "@/lib/utils";
import type { Version } from "@/types/api";

const bumpOptions = [
  { value: "patch", label: "Patch", description: "Backward-compatible fixes" },
  { value: "minor", label: "Minor", description: "Adds icons without breaking changes" },
  { value: "major", label: "Major", description: "Breaking naming or API changes" },
] as const;

export function VersionTable({
  versions,
  projectId,
}: {
  versions: Version[];
  projectId: string;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [buildOpen, setBuildOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<"patch" | "minor" | "major">("patch");
  const [versionId, setVersionId] = useState<string | null>(null);

  const currentVersion = useMemo(() => versions[0]?.version ?? "0.0.0", [versions]);

  const handlePublish = async () => {
    const created = await createVersion(projectId, {
      type: selectedType,
      changelog: "Generated from the Gliforge dashboard.",
    });

    setVersionId(created.id);
    setModalOpen(false);
    setBuildOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
        <Button onClick={() => setModalOpen(true)}>Create new version</Button>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/8">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-primary text-text-tertiary">
            <tr>
              {["Version", "Type", "Published", "Icon count", "Status", "npm", "Actions"].map((label) => (
                <th key={label} className="px-4 py-3 font-medium">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {versions.map((version, index) => (
              <tr
                key={version.id}
                className={index === 0 ? "bg-accent/5" : "border-t border-white/6 bg-background-secondary"}
              >
                <td className="px-4 py-4 font-mono text-text-primary">{version.version}</td>
                <td className="px-4 py-4">
                  <Badge variant={version.type}>{version.type}</Badge>
                </td>
                <td className="px-4 py-4 text-text-secondary">{formatDate(version.publishedAt)}</td>
                <td className="px-4 py-4 font-mono text-text-primary">{version.iconCount}</td>
                <td className="px-4 py-4">
                  <Badge
                    variant={
                      version.status === "published"
                        ? "published"
                        : version.status === "failed"
                          ? "failed"
                          : "building"
                    }
                  >
                    {version.status}
                  </Badge>
                </td>
                <td className="px-4 py-4 text-text-secondary">
                  {version.npmUrl ? (
                    <a href={version.npmUrl} className="inline-flex items-center gap-1 text-accent">
                      package
                      <ExternalLink className="size-3.5" />
                    </a>
                  ) : (
                    "Pending"
                  )}
                </td>
                <td className="px-4 py-4">
                  <Button variant="ghost" size="sm">
                    View log
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Create new version"
        description="Choose the semantic bump and publish to npm when the project passes the checklist."
      >
        <div className="space-y-6">
          <div className="rounded-md border border-white/8 bg-background-primary px-4 py-3 font-mono text-sm text-text-primary">
            Current version: {currentVersion}
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {bumpOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedType(option.value)}
                className={`rounded-md border p-4 text-left ${selectedType === option.value ? "border-accent bg-accent/10" : "border-white/8 bg-background-primary"}`}
              >
                <p className="font-medium text-text-primary">{option.label}</p>
                <p className="mt-2 text-sm text-text-secondary">{option.description}</p>
              </button>
            ))}
          </div>
          <textarea
            className="min-h-28 w-full rounded-md border border-white/8 bg-background-primary px-4 py-3 text-sm text-text-primary outline-none"
            defaultValue="What's included in this release?"
          />
          <div className="space-y-2 rounded-md bg-background-primary p-4 text-sm text-text-secondary">
            <p>• Icons optimized</p>
            <p>• Framework targets selected</p>
            <p>• npm token verified</p>
            <p className="font-mono text-xs text-text-tertiary">Estimated time: 15-30 seconds</p>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => void handlePublish()} leadingIcon={<Rocket className="size-4" />}>
              Publish to npm
            </Button>
          </div>
        </div>
      </Modal>

      <BuildProgress
        open={buildOpen}
        onOpenChange={setBuildOpen}
        projectId={projectId}
        versionId={versionId}
      />
    </div>
  );
}
