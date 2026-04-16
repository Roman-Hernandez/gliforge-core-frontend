"use client";

import { Check, Copy, Download, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/utils";
import { normalizeSvgPreviewMarkup } from "@/lib/svg-preview";
import type { Icon } from "@/types/api";

function createTags(name: string) {
  return name
    .split(/[-_]/)
    .filter(Boolean)
    .slice(0, 3);
}

function getFrameworkSnippets(iconName: string) {
  const componentName = iconName
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  return {
    React: `<${componentName}Icon size={24} />`,
    Vue: `<${componentName}Icon :size="24" />`,
    Svelte: `<${componentName}Icon size={24} />`,
  } as const;
}

export function IconDetailPanel({
  icon,
  open,
  onClose,
}: {
  icon: Icon | null;
  open: boolean;
  onClose: () => void;
}) {
  const [activeSnippet, setActiveSnippet] = useState<"React" | "Vue" | "Svelte">("React");
  const [copied, setCopied] = useState(false);

  const tags = useMemo(() => (icon ? createTags(icon.name) : []), [icon]);
  const snippets = useMemo(
    () => (icon ? getFrameworkSnippets(icon.name) : null),
    [icon],
  );
  const previewMarkup = icon?.svgContent ? normalizeSvgPreviewMarkup(icon.svgContent) : null;

  const handleCopySnippet = async () => {
    if (!snippets) {
      return;
    }

    await navigator.clipboard.writeText(snippets[activeSnippet]);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2_000);
  };

  const handleDownload = () => {
    if (!icon?.svgContent) {
      return;
    }

    const blob = new Blob([icon.svgContent], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${icon.name}.svg`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (!open) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
        aria-label="Close metadata panel"
      />
      <aside className="fixed top-0 right-0 z-50 h-[100dvh] w-full max-w-[360px] overflow-hidden border-l border-white/6 bg-background-inverse p-6 shadow-2xl shadow-black/40 transition-transform duration-300">
      <div className="flex h-full flex-col gap-6">
        {!icon ? (
          <div className="rounded-xl bg-background-secondary p-4 text-sm text-text-secondary">
            Select an icon to view its details.
          </div>
        ) : (
          <>
        <div className="aspect-square shrink-0 rounded-xl bg-background-secondary p-4 shadow-inner shadow-black/20">
          <div className="relative flex h-full items-center justify-center rounded-lg border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(229,231,235,0.94))] text-zinc-950">
            {previewMarkup ? (
              <div
                className="[&_svg]:block [&_svg]:h-28 [&_svg]:w-28 [&_svg]:max-h-28 [&_svg]:max-w-28"
                dangerouslySetInnerHTML={{ __html: previewMarkup }}
              />
            ) : (
              <span className="text-sm font-medium text-zinc-500">
                {icon.status === "pending" ? "Processing icon..." : "Preview unavailable"}
              </span>
            )}
            <div className="pointer-events-none absolute inset-5 rounded-md border border-dashed border-accent/20" />
            <div className="pointer-events-none absolute inset-y-5 left-1/2 w-px -translate-x-1/2 bg-accent/12" />
            <div className="pointer-events-none absolute inset-x-5 top-1/2 h-px -translate-y-1/2 bg-accent/12" />
          </div>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto pr-1">
          <div className="space-y-2">
            <label className="text-xs font-medium text-text-tertiary">Icon name</label>
            <div className="rounded-lg bg-background-secondary px-3 py-3 font-mono text-sm text-text-primary">
              {icon.name}.svg
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-medium text-text-tertiary">Tags</label>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-background-secondary px-2.5 py-1 text-xs text-text-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-white/6 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-tertiary">Status</span>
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
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-tertiary">File size</span>
              <span className="font-mono text-text-primary">{formatBytes(icon.fileSizeOriginal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-tertiary">Optimized</span>
              <span className="font-mono text-text-primary">{formatBytes(icon.fileSizeOptimized)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-tertiary">Path</span>
              <span className="max-w-[160px] truncate text-right font-mono text-xs text-text-primary">
                {icon.filePath}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-medium text-text-tertiary">Framework snippet</label>
            <div className="flex gap-2">
              {(["React", "Vue", "Svelte"] as const).map((framework) => (
                <button
                  key={framework}
                  type="button"
                  onClick={() => setActiveSnippet(framework)}
                  className={
                    activeSnippet === framework
                      ? "flex-1 rounded-md bg-accent/14 px-3 py-1.5 text-xs font-medium text-accent"
                      : "flex-1 rounded-md bg-background-secondary px-3 py-1.5 text-xs text-text-secondary transition hover:text-text-primary"
                  }
                >
                  {framework}
                </button>
              ))}
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-white/6 bg-background-primary">
              <pre className="overflow-x-auto px-4 py-4 font-mono text-[11px] leading-6 text-accent">
                <code>{snippets?.[activeSnippet]}</code>
              </pre>
              <button
                type="button"
                onClick={() => void handleCopySnippet()}
                className="absolute top-2 right-2 grid size-8 place-items-center rounded-md bg-background-secondary text-text-secondary opacity-0 transition hover:text-text-primary group-hover:opacity-100"
                aria-label="Copy snippet"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="shrink-0 space-y-2">
          <Button className="w-full" onClick={handleDownload} disabled={!icon.svgContent}>
            <Download className="size-4" />
            Download SVG
          </Button>
          <Button className="w-full" variant="secondary" disabled>
            <Sparkles className="size-4" />
            Optimize paths
          </Button>
        </div>
          </>
        )}
      </div>
    </aside>
    </>
  );
}
