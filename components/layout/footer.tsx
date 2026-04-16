import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background-secondary pt-24 pb-12">
      <div className="mx-auto mb-16 grid max-w-7xl grid-cols-2 gap-12 px-6 md:grid-cols-4 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <span className="mb-6 block font-sans text-lg font-bold tracking-[-0.04em] text-text-primary">
            Gliforge
          </span>
          <p className="mb-6 max-w-xs text-sm leading-relaxed text-text-secondary">
            The precision platform for modern iconography deployment.
          </p>
          <div className="flex gap-4">
            <Link href="/docs" className="text-text-tertiary transition hover:text-text-primary">
              Docs
            </Link>
            <Link href="/changelog" className="text-text-tertiary transition hover:text-text-primary">
              Log
            </Link>
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-sm font-semibold text-text-primary">Product</h4>
          <div className="space-y-4 text-sm text-text-secondary">
            <Link href="#features" className="block transition hover:text-accent">
              Features
            </Link>
            <Link href="/pricing" className="block transition hover:text-accent">
              Pricing
            </Link>
            <Link href="/changelog" className="block transition hover:text-accent">
              Changelog
            </Link>
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-sm font-semibold text-text-primary">Resources</h4>
          <div className="space-y-4 text-sm text-text-secondary">
            <Link href="/docs" className="block transition hover:text-accent">
              Documentation
            </Link>
            <Link href="/docs" className="block transition hover:text-accent">
              API Reference
            </Link>
            <a href="https://github.com" className="block transition hover:text-accent">
              GitHub
            </a>
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-sm font-semibold text-text-primary">Company</h4>
          <div className="space-y-4 text-sm text-text-secondary">
            <Link href="/docs" className="block transition hover:text-accent">
              About
            </Link>
            <Link href="/docs" className="block transition hover:text-accent">
              Blog
            </Link>
            <Link href="/docs" className="block transition hover:text-accent">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h4 className="mb-6 text-sm font-semibold text-text-primary">Legal</h4>
          <div className="space-y-4 text-sm text-text-secondary">
            <Link href="/docs" className="block transition hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/docs" className="block transition hover:text-accent">
              Terms of Service
            </Link>
            <Link href="/docs" className="block transition hover:text-accent">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-6 pt-12 md:flex-row">
        <span className="text-xs text-text-tertiary">
          Copyright 2026 Gliforge Inc.
        </span>
        <span className="text-xs text-text-tertiary">
          v2.4.0-stable
        </span>
      </div>
    </footer>
  );
}
