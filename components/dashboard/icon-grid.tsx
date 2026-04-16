"use client";

import { useState } from "react";
import { Shapes } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { IconCard } from "@/components/dashboard/icon-card";
import type { Icon } from "@/types/api";

export function IconGrid({
  icons,
  activeIconId,
  onActiveChange,
}: {
  icons: Icon[];
  activeIconId?: string | null;
  onActiveChange?: (icon: Icon) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const selectedCount = selectedIds.length;

  if (!icons.length) {
    return (
      <EmptyState
        icon={Shapes}
        title="No icons uploaded yet"
        description="Start with a batch of SVGs and Gliforge will prepare them for versioning."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {icons.map((icon) => (
          <IconCard
            key={icon.id}
            icon={icon}
            active={activeIconId === icon.id}
            selected={selectedIds.includes(icon.id)}
            onActivate={() => onActiveChange?.(icon)}
            onSelect={(checked) =>
              setSelectedIds((current) =>
                checked ? [...current, icon.id] : current.filter((id) => id !== icon.id),
              )
            }
          />
        ))}
      </div>
      {selectedCount > 0 ? (
        <div className="sticky bottom-4 rounded-full border border-accent/20 bg-background-secondary/95 px-4 py-3 text-sm text-text-primary backdrop-blur-xl">
          {selectedCount} icons selected. Bulk actions live here.
        </div>
      ) : null}
    </div>
  );
}
