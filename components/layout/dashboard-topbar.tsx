"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Bell, ChevronRight, Search } from "lucide-react";

import { useAuth } from "@/lib/hooks/use-auth";
import { useProjects } from "@/lib/hooks/use-projects";

function formatSegment(segment: string) {
  return segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function DashboardTopbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { projects } = useProjects();
  const projectById = new Map(projects.map((project) => [project.id, project.name]));
  const segments = pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => projectById.get(segment) ?? formatSegment(segment));
  const activeProjectId = pathname.match(/^\/projects\/([^/]+)/)?.[1];
  const publishHref = activeProjectId ? `/projects/${activeProjectId}/versions` : "/projects";

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex h-12 items-center justify-between border-b border-white/6 bg-background-primary/90 px-4 backdrop-blur-xl lg:left-60">
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        {segments.map((segment, index) => (
          <div key={segment} className="flex items-center gap-2">
            {index > 0 ? <ChevronRight className="size-3.5 text-text-tertiary" /> : null}
            <span className={index === segments.length - 1 ? "text-text-primary" : undefined}>{segment}</span>
          </div>
        ))}
      </div>

      <div className="hidden h-9 min-w-80 items-center gap-3 rounded-full border border-white/8 bg-background-secondary px-4 md:flex">
        <Search className="size-4 text-text-tertiary" />
        <span className="text-sm text-text-tertiary">Search projects, icons, versions</span>
        <span className="ml-auto rounded border border-white/8 px-2 py-0.5 font-mono text-[11px] text-text-tertiary">
          CMD+K
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="grid size-9 place-items-center rounded-full border border-white/8 bg-background-secondary text-text-tertiary transition hover:text-text-primary"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
        </button>
        <Link
          href={publishHref}
          className="inline-flex h-9 items-center justify-center rounded-sm bg-accent px-3 text-xs font-medium text-accent-foreground shadow-glow transition hover:bg-accent-hover"
        >
          Publish
        </Link>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="grid size-9 place-items-center rounded-full bg-accent/12 font-mono text-sm text-accent">
              {user?.name?.slice(0, 2).toUpperCase() ?? "GF"}
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="z-50 min-w-52 rounded-md border border-white/8 bg-background-tertiary p-2 shadow-ambient">
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-text-primary">{user?.name ?? "Guest User"}</p>
                <p className="text-xs text-text-tertiary">{user?.email ?? "No active session"}</p>
              </div>
              <DropdownMenu.Separator className="my-2 h-px bg-white/8" />
              <DropdownMenu.Item asChild>
                <Link
                  href="/settings"
                  className="block rounded-sm px-3 py-2 text-sm text-text-secondary outline-none hover:bg-white/5 hover:text-text-primary"
                >
                  Account settings
                </Link>
              </DropdownMenu.Item>
              <DropdownMenu.Item
                onSelect={() => void logout()}
                className="rounded-sm px-3 py-2 text-sm text-status-failed outline-none hover:bg-status-failed/10"
              >
                Sign out
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </div>
  );
}
