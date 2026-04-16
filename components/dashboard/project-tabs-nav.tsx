"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

const tabs = [
  { label: "Icons", href: "" },
  { label: "Versions", href: "/versions" },
  { label: "Analytics", href: "/analytics" },
  { label: "Settings", href: "/settings" },
];

export function ProjectTabsNav({
  projectId,
  activeTab,
}: {
  projectId: string;
  activeTab: "icons" | "versions" | "analytics" | "settings";
}) {
  return (
    <div className="flex gap-6 border-b border-white/6">
      {tabs.map((tab) => {
        const tabValue = tab.label.toLowerCase() as typeof activeTab;
        return (
          <Link
            key={tab.label}
            href={`/projects/${projectId}${tab.href}`}
            className={cn(
              "border-b-2 border-transparent py-3 text-sm transition",
              activeTab === tabValue
                ? "border-accent text-text-primary"
                : "text-text-secondary hover:text-text-primary",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
