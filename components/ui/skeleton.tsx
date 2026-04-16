import { cn } from "@/lib/utils";

export function Skeleton({
  variant = "text",
  className,
}: {
  variant?: "text" | "card" | "icon-card";
  className?: string;
}) {
  if (variant === "card") {
    return (
      <div className={cn("rounded-md border border-white/6 bg-white/[0.03] p-6", className)}>
        <div className="h-5 w-32 animate-pulse rounded bg-white/10" />
        <div className="mt-4 h-4 w-56 animate-pulse rounded bg-white/8" />
        <div className="mt-8 grid grid-cols-3 gap-3">
          <div className="h-10 animate-pulse rounded bg-white/8" />
          <div className="h-10 animate-pulse rounded bg-white/8" />
          <div className="h-10 animate-pulse rounded bg-white/8" />
        </div>
      </div>
    );
  }

  if (variant === "icon-card") {
    return (
      <div className={cn("rounded-md border border-white/6 bg-white/[0.03] p-4", className)}>
        <div className="h-12 w-12 animate-pulse rounded bg-white/10" />
        <div className="mt-4 h-3 w-20 animate-pulse rounded bg-white/8" />
      </div>
    );
  }

  return <div className={cn("h-4 animate-pulse rounded bg-white/8", className)} />;
}
