"use client";

import { Check, Copy, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { normalizeSvgPreviewMarkup } from "@/lib/svg-preview";
import type { Icon } from "@/types/api";

export function IconCard({
  icon,
  active,
  selected,
  onSelect,
  onActivate,
}: {
  icon: Icon;
  active?: boolean;
  selected?: boolean;
  onSelect?: (checked: boolean) => void;
  onActivate?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const previewAvailable = Boolean(icon.svgContent);
  const previewMarkup = icon.svgContent ? normalizeSvgPreviewMarkup(icon.svgContent) : null;
  const previewLabel =
    icon.status === "error" ? "Optimization failed" : icon.status === "pending" ? "Pending optimization" : "Preview unavailable";

  const handleCopy = async () => {
    if (!icon.svgContent) {
      return;
    }

    await navigator.clipboard.writeText(icon.svgContent);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2_000);
  };

  return (
    <Card
      className="group relative aspect-square overflow-hidden p-0"
      variant={selected || active ? "selected" : "hover"}
    >
      {onSelect ? (
        <label className="absolute top-3 left-3 z-10 hidden items-center gap-2 rounded-full bg-background-secondary/90 px-2 py-1 text-xs text-text-secondary group-hover:flex">
          <input
            type="checkbox"
            checked={selected}
            onChange={(event) => onSelect(event.target.checked)}
          />
          select
        </label>
      ) : null}
      <button
        type="button"
        onClick={onActivate}
        className="flex h-full w-full flex-col text-left"
        aria-label={`Inspect ${icon.name}`}
      >
        <div className="relative flex min-h-0 flex-1 items-center justify-center rounded-t-[inherit] bg-background-secondary px-3 pt-4 pb-3">
          <div className="flex h-full w-full items-center justify-center rounded-lg bg-[linear-gradient(180deg,rgba(255,255,255,0.97),rgba(234,236,240,0.94))] text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            {previewAvailable ? (
              <div
                className="[&_svg]:block [&_svg]:h-14 [&_svg]:w-14 [&_svg]:max-h-14 [&_svg]:max-w-14 [&_svg]:overflow-visible"
                dangerouslySetInnerHTML={{
                  __html: previewMarkup ?? "",
                }}
              />
            ) : (
              <span className="px-3 text-center text-xs font-medium text-zinc-500">{previewLabel}</span>
            )}
          </div>
          {active ? (
            <div className="absolute top-2.5 right-2.5 size-2.5 rounded-full bg-accent shadow-[0_0_0_4px_rgba(19,19,20,0.9)]">
            </div>
          ) : null}
        </div>
        <div className="rounded-b-[inherit] bg-background-secondary px-3 pb-3">
          <p className="truncate font-mono text-[10px] tracking-[0.02em] text-text-primary">
            {icon.name}
          </p>
          <p className="mt-1 text-xs text-text-tertiary">{icon.status === "optimized" ? "Ready" : icon.status}</p>
        </div>
      </button>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 rounded-[inherit] bg-background-primary/60 opacity-0 transition duration-150 group-hover:opacity-100">
        <Button variant="icon" size="sm" className="pointer-events-auto" onClick={handleCopy} aria-label="Copy SVG">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </Button>
        <Button variant="icon" size="sm" className="pointer-events-auto" aria-label="Rename icon">
          <Pencil className="size-4" />
        </Button>
        <Button variant="icon" size="sm" className="pointer-events-auto" aria-label="Delete icon">
          <Trash2 className="size-4" />
        </Button>
      </div>
    </Card>
  );
}
