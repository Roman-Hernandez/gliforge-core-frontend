import { cn } from "@/lib/utils";

type BadgeVariant =
  | "published"
  | "building"
  | "failed"
  | "draft"
  | "free"
  | "pro"
  | "enterprise"
  | "major"
  | "minor"
  | "patch"
  | "react"
  | "vue"
  | "svelte";

const variants: Record<BadgeVariant, string> = {
  published: "bg-status-published/14 text-status-published",
  building: "animate-pulse bg-status-building/16 text-status-building",
  failed: "bg-status-failed/14 text-status-failed",
  draft: "bg-background-tertiary text-text-secondary",
  free: "bg-background-tertiary text-text-secondary",
  pro: "bg-accent/16 text-accent",
  enterprise: "bg-sky-400/14 text-sky-300",
  major: "bg-status-failed/14 text-status-failed",
  minor: "bg-status-building/14 text-status-building",
  patch: "bg-status-published/14 text-status-published",
  react: "bg-sky-400/14 text-sky-300",
  vue: "bg-emerald-400/14 text-emerald-300",
  svelte: "bg-orange-400/14 text-orange-300",
};

export function Badge({
  variant,
  children,
  className,
}: {
  variant: BadgeVariant;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-[0.01em]",
        variants[variant],
        className,
      )}
    >
      {children ?? variant}
    </span>
  );
}
