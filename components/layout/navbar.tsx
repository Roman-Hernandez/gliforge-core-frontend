import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-sans text-lg font-bold tracking-[-0.04em] text-text-primary">
            Gliforge
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="#features"
              className="text-sm text-text-tertiary transition hover:text-accent"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="text-sm text-text-tertiary transition hover:text-accent"
            >
              Pricing
            </Link>
            <Link
              href="/docs"
              className="text-sm text-text-tertiary transition hover:text-accent"
            >
              Docs
            </Link>
            <Link
              href="/changelog"
              className="text-sm text-text-tertiary transition hover:text-accent"
            >
              Changelog
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="px-3 py-1 text-sm text-text-secondary transition hover:text-text-primary"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="inner-glow inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition active:scale-95 hover:bg-accent-hover"
          >
            Get started
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
