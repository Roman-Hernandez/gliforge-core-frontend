"use client";

import Link from "next/link";
import { Lock, Star, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const quotes = [
  "The precision in icon management is unparalleled. It feels less like a library and more like a high-performance IDE for visual assets.",
  "A good asset pipeline disappears into the workflow. The speed here changes how teams publish.",
  "This is the first icon workspace that feels built for product teams instead of one-off exports.",
];

const authors = [
  { name: "Alex Rivers", role: "Design Lead @ MonoFlow" },
  { name: "Sam Ortega", role: "Frontend Lead @ CraftGrid" },
  { name: "Nina Sol", role: "Creative Systems @ PrismFlow" },
];

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setQuoteIndex((current) => (current + 1) % quotes.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-background-primary">
      <aside className="relative hidden overflow-hidden bg-background-inverse lg:flex lg:w-1/2 lg:flex-col lg:justify-between lg:p-12">
        <div className="geometric-pattern absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(208,188,255,0.08),transparent_35%,transparent)]" />

        <div className="relative z-10 flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <div className="relative flex aspect-square items-center justify-center">
              <div className="absolute inset-0 rotate-45 scale-75 border border-border/20" />
              <div className="absolute inset-0 rotate-12 scale-90 border border-accent/12" />
              <div className="inner-glow relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-2xl bg-background-tertiary shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.12),transparent_34%),radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.1),transparent_28%),radial-gradient(circle_at_35%_75%,rgba(255,255,255,0.08),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.01))]" />
                <div className="absolute inset-0 bg-[conic-gradient(from_160deg_at_50%_50%,rgba(255,255,255,0.06),transparent_18%,rgba(255,255,255,0.08)_36%,transparent_54%,rgba(255,255,255,0.05)_74%,transparent)] opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-background-inverse/70 to-transparent" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg space-y-4">
          <div className="flex gap-1 text-accent">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-3.5 fill-current" />
            ))}
          </div>
          <blockquote className="text-xl leading-relaxed font-medium tracking-tight text-text-primary">
            &ldquo;{quotes[quoteIndex]}&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background-secondary/90 text-text-secondary">
              <Lock className="size-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-text-primary">{authors[quoteIndex]?.name}</p>
              <p className="text-xs text-text-secondary">
                {authors[quoteIndex]?.role}
              </p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex w-full flex-col bg-background-primary lg:w-1/2">
        <div className="flex items-center gap-3 px-8 pt-8 md:px-12 md:pt-10">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Terminal className="size-5" />
          </div>
          <span className="text-lg font-extrabold tracking-[-0.04em] text-text-primary">
            Gliforge
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-center px-8 py-12 md:px-12">{children}</div>

        <div className="mt-auto flex items-center justify-between border-t border-border/10 px-8 py-8 md:px-12">
          <span className="text-xs text-text-secondary">
            v2.4.0 stable
          </span>
          <div className="flex gap-4">
            <Link
              href="/docs"
              className="text-xs text-text-secondary transition hover:text-accent"
            >
              Privacy
            </Link>
            <Link
              href="/docs"
              className="text-xs text-text-secondary transition hover:text-accent"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
