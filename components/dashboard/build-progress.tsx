"use client";

import { CheckCircle2, Circle, LoaderCircle, XCircle } from "lucide-react";
import { useEffect, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useVersion } from "@/lib/hooks/use-versions";

const allSteps = [
  "Fetching icons from storage",
  "Running SVGO optimization",
  "Generating React components",
  "Generating Vue components",
  "Generating Svelte components",
  "Building TypeScript definitions",
  "Creating npm package",
  "Publishing to registry",
];

export function BuildProgress({
  open,
  onOpenChange,
  projectId,
  versionId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  versionId: string | null;
}) {
  const { version } = useVersion(projectId, versionId ?? "");

  useEffect(() => {
    if (!versionId || !open) {
      return;
    }

    if (version?.status !== "building") {
      return;
    }

    const timer = window.setInterval(() => {
      // Reserved for version polling integration.
    }, 2_000);

    return () => window.clearInterval(timer);
  }, [open, version?.status, versionId]);

  const stepStates = useMemo(() => {
    const runningIndex = version?.status === "building" ? 4 : version?.status === "published" ? allSteps.length : 3;
    return allSteps.map((label, index) => ({
      label,
      state:
        version?.status === "failed" && index === runningIndex
          ? "error"
          : index < runningIndex
            ? "success"
            : index === runningIndex && version?.status === "building"
              ? "running"
              : "pending",
    }));
  }, [version?.status]);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Publishing build"
      description="Track every stage of the registry release pipeline."
      hideClose={version?.status === "building"}
    >
      <div className="space-y-4">
        {stepStates.map((step) => (
          <div key={step.label} className="flex items-center gap-3 rounded-md bg-background-primary px-4 py-3">
            {step.state === "success" ? (
              <CheckCircle2 className="size-4 text-status-published" />
            ) : step.state === "running" ? (
              <LoaderCircle className="size-4 animate-spin text-accent" />
            ) : step.state === "error" ? (
              <XCircle className="size-4 text-status-failed" />
            ) : (
              <Circle className="size-4 text-text-tertiary" />
            )}
            <span className="text-sm text-text-primary">{step.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-md border border-white/8 bg-[#0b0d0b] p-4 font-mono text-xs leading-6 text-zinc-300">
        <div>[build] fetching manifest...</div>
        <div>[svgo] optimized 248/248 icons</div>
        <div>[bundler] generating framework entrypoints</div>
        <div>[npm] waiting for publish confirmation...</div>
      </div>
      {version?.status === "failed" ? (
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary">View full log</Button>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      ) : null}
    </Modal>
  );
}
