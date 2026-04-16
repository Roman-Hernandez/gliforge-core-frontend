import { CircleCheck, type LucideIcon } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  leadingIcon?: LucideIcon;
  trailingIcon?: ReactNode;
  success?: boolean;
}

export function Input({
  id,
  label,
  hint,
  error,
  className,
  leadingIcon: LeadingIcon,
  trailingIcon,
  success,
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-text-primary">
        {label}
      </label>
      <div
        className={cn(
          "flex h-11 items-center gap-3 rounded-sm border bg-background-inverse px-3 transition duration-150",
          error
            ? "border-status-failed/80"
            : success
              ? "border-status-published/60"
              : "border-border/60 focus-within:border-accent",
          props.disabled && "opacity-60",
        )}
      >
        {LeadingIcon ? <LeadingIcon className="size-4 text-text-tertiary" strokeWidth={1.5} /> : null}
        <input
          id={id}
          className={cn(
            "w-full border-0 bg-transparent font-mono text-sm text-text-primary outline-none placeholder:text-text-tertiary",
            className,
          )}
          {...props}
        />
        {trailingIcon}
        {success && !trailingIcon ? (
          <CircleCheck className="size-4 text-status-published" strokeWidth={1.5} />
        ) : null}
      </div>
      {error ? (
        <p className="text-xs text-status-failed">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-tertiary">{hint}</p>
      ) : null}
    </div>
  );
}
