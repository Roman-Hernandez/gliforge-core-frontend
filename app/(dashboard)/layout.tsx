"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";

import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/hooks/use-auth";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAuth();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  if (!mounted || isLoading) {
    return (
      <div className="flex min-h-screen bg-background-primary">
        <div className="hidden w-60 border-r border-white/6 p-4 lg:block">
          <Skeleton variant="card" className="h-full" />
        </div>
        <div className="flex-1 p-4">
          <Skeleton className="mb-4 h-12 w-full" />
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton variant="card" />
            <Skeleton variant="card" />
            <Skeleton variant="card" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background-primary">
      <DashboardSidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-60">
        <DashboardTopbar />
        <main className="flex-1 px-4 pt-[4.5rem] pb-6 md:px-6">{children}</main>
      </div>
    </div>
  );
}
