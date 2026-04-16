"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  Activity,
  BarChart3,
  Boxes,
  FolderKanban,
  KeyRound,
  PackagePlus,
  PanelsTopLeft,
  Receipt,
  Settings,
  Users,
  WandSparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/hooks/use-auth";
import { useProjects } from "@/lib/hooks/use-projects";

const settingsLinks = [
  { href: "/settings/team", label: "Team", icon: Users },
  { href: "/settings/billing", label: "Billing", icon: Receipt },
  { href: "/settings/npm-token", label: "Tokens", icon: KeyRound },
  { href: "/settings", label: "Integrations", icon: Settings },
];

function getActiveProjectId(pathname: string) {
  const match = pathname.match(/^\/projects\/([^/]+)/);
  return match?.[1] ?? null;
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { projects } = useProjects();
  const activeProjectId = getActiveProjectId(pathname);
  const activeProject = projects.find((project) => project.id === activeProjectId) ?? projects[0] ?? null;
  const activeProjectHref = activeProject ? `/projects/${activeProject.id}` : "/projects";
  const publishHref = activeProject ? `/projects/${activeProject.id}/versions` : "/projects";
  const analyticsHref = activeProject ? `/projects/${activeProject.id}/analytics` : "/projects";
  const platformLinks = [
    { href: "/dashboard", label: "Dashboard", icon: PanelsTopLeft },
    { href: "/projects", label: "Projects", icon: FolderKanban },
    { href: activeProjectHref, label: "Icons", icon: Boxes },
    { href: publishHref, label: "Publish", icon: PackagePlus },
    { href: analyticsHref, label: "Analytics", icon: BarChart3 },
    { href: "/dashboard/activity", label: "Activity", icon: Activity },
  ];

  return (
    <aside className="fixed top-0 left-0 z-40 hidden h-screen w-60 border-r border-white/6 bg-background-secondary lg:flex lg:flex-col">
      <div className="border-b border-white/6 px-6 py-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border border-accent/20 bg-accent/10 font-mono text-sm text-accent">
            gf
          </span>
          <div>
            <p className="font-semibold text-text-primary">Gliforge</p>
            <p className="text-xs text-text-tertiary">Cloud IDE</p>
          </div>
        </Link>
      </div>

      <div className="p-4">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex w-full items-center justify-between rounded-md border border-white/8 bg-background-primary px-3 py-3 text-left">
              <div>
                <p className="font-mono text-sm text-text-primary">
                  {activeProject?.name ?? "Select project"}
                </p>
                <p className="text-xs text-text-tertiary">{projects.length} projects available</p>
              </div>
              <WandSparkles className="size-4 text-text-tertiary" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="z-50 min-w-64 rounded-md border border-white/8 bg-background-tertiary p-2 shadow-ambient">
              {projects.slice(0, 6).map((project) => (
                <DropdownMenu.Item key={project.id} asChild>
                  <Link
                    href={`/projects/${project.id}`}
                    className="block rounded-sm px-3 py-2 text-sm text-text-secondary outline-none transition hover:bg-white/5 hover:text-text-primary"
                  >
                    {project.name}
                  </Link>
                </DropdownMenu.Item>
              ))}
              <DropdownMenu.Separator className="my-2 h-px bg-white/8" />
              <DropdownMenu.Item asChild>
                <Link
                  href="/projects/new"
                  className="block rounded-sm px-3 py-2 text-sm text-accent outline-none transition hover:bg-accent/10"
                >
                  New project
                </Link>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <SidebarSection label="Platform" links={platformLinks} pathname={pathname} />
        <div className="my-4 h-px bg-white/6" />
        <SidebarSection label="Settings" links={settingsLinks} pathname={pathname} />
      </div>

      <div className="border-t border-white/6 px-4 py-4">
        <div className="flex items-center gap-3 rounded-md bg-background-primary p-3">
          <div className="grid size-10 place-items-center rounded-full bg-white/6 font-mono text-sm text-text-primary">
            {user?.name?.slice(0, 2).toUpperCase() ?? "GF"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-text-primary">{user?.name ?? "Guest User"}</p>
            <Badge variant={(user?.plan ?? "free") as "free" | "pro" | "enterprise"} className="mt-1">
              {user?.plan ?? "free"}
            </Badge>
          </div>
          <Link href="/settings">
            <Settings className="size-4 text-text-tertiary" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

function SidebarSection({
  label,
  links,
  pathname,
}: {
  label: string;
  links: { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
  pathname: string;
}) {
  return (
    <section className="space-y-2">
      <p className="px-3 text-xs font-medium text-text-tertiary">{label}</p>
      {links.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        const Icon = link.icon;

        return (
          <Link
            key={`${link.label}-${link.href}`}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-r-md border-l-2 px-3 py-2.5 text-sm transition",
              active
                ? "border-accent bg-accent/10 text-text-primary"
                : "border-transparent text-text-secondary hover:bg-white/4 hover:text-text-primary",
            )}
          >
            <Icon className="size-4" />
            <span>{link.label}</span>
          </Link>
        );
      })}
    </section>
  );
}
