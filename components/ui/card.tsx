import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type CardVariant = "default" | "hover" | "selected";

const variantClasses: Record<CardVariant, string> = {
  default: "border-border/20 bg-background-secondary",
  hover: "border-border/20 bg-background-secondary hover:border-border/30 hover:bg-white/[0.03]",
  selected: "border-accent/24 bg-background-secondary shadow-glow",
};

export function Card({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: CardVariant }) {
  return (
    <div
      className={cn(
        "rounded-md border p-6 transition duration-150",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
