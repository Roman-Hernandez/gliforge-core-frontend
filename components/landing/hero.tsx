import Link from "next/link";
import {
  Activity,
  Folder,
  Gauge,
  History,
  Plus,
  Puzzle,
  Settings,
  ShieldCheck,
  Smile,
  Upload,
  Users,
} from "lucide-react";

export function Hero() {
  const icons = [Gauge, Folder, Smile, Upload, Activity, History, Users, ShieldCheck, Puzzle, Settings];

  return (
    <section className="mb-24 px-6 text-center">
      <div className="mx-auto max-w-7xl">
        <span className="mb-6 block text-sm font-medium tracking-[0.01em] text-accent">
          Production-ready pipeline
        </span>
        <h1 className="mx-auto mb-8 max-w-4xl text-5xl font-extrabold tracking-[-0.05em] text-text-primary md:text-7xl md:leading-[1.1]">
          Your icon library, published to npm in <span className="text-status-published">seconds</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl">
          Create, manage and publish production-ready React, Vue and Svelte icon libraries without
          writing a single line of configuration.
        </p>
        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="inner-glow inline-flex w-full items-center justify-center rounded-lg bg-accent px-8 py-4 font-sans text-base font-semibold text-accent-foreground transition hover:bg-accent-hover sm:w-auto"
          >
            Start for free
          </Link>
          <a
            href="https://github.com"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-background-tertiary/30 px-8 py-4 font-sans text-base font-semibold text-text-primary transition hover:bg-background-tertiary/50 sm:w-auto"
          >
            View on GitHub
          </a>
        </div>
        <div className="mb-16 flex items-center justify-center gap-3 text-sm text-text-tertiary">
          <span className="flex -space-x-2">
            <span className="size-6 rounded-full border-2 border-background-primary bg-zinc-800" />
            <span className="size-6 rounded-full border-2 border-background-primary bg-zinc-700" />
            <span className="size-6 rounded-full border-2 border-background-primary bg-zinc-600" />
          </span>
          <span>Trusted by 4,200+ developers</span>
        </div>

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-background-inverse shadow-2xl">
          <div className="flex h-10 items-center gap-2 border-b border-white/5 bg-background-secondary px-4">
            <div className="flex gap-1.5">
              <div className="size-3 rounded-full bg-red-500/20" />
              <div className="size-3 rounded-full bg-yellow-500/20" />
              <div className="size-3 rounded-full bg-green-500/20" />
            </div>
            <div className="ml-4 flex h-6 flex-1 items-center rounded-md border border-white/5 bg-background-inverse px-3">
              <span className="font-mono text-[10px] text-zinc-600">app.gliforge.dev/projects/icons-core</span>
            </div>
          </div>

          <div className="relative aspect-video bg-background-inverse p-8">
            <div className="grid grid-cols-4 gap-6 md:grid-cols-6">
              {icons.map((Icon, index) => (
                <div
                  key={index}
                  className="group flex aspect-square items-center justify-center rounded-lg border border-white/5 bg-background-tertiary transition hover:border-accent/50"
                >
                  <Icon className="size-5 text-zinc-400 transition group-hover:text-accent" />
                </div>
              ))}
              <div className="flex aspect-square items-center justify-center rounded-lg border border-accent/30 bg-accent/10 animate-pulse">
                <Plus className="size-5 text-accent" />
              </div>
            </div>

            <div className="absolute top-10 right-0 bottom-0 hidden w-64 border-l border-white/5 bg-background-secondary p-6 lg:block">
              <h4 className="mb-6 text-sm font-medium text-text-tertiary">
                Metadata
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">File name</p>
                  <p className="font-mono text-xs text-zinc-300">dashboard.svg</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-500">Dimensions</p>
                  <p className="font-mono text-xs text-zinc-300">24 x 24</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-500">Path count</p>
                  <p className="font-mono text-xs text-zinc-300">4 nodes</p>
                </div>
                <div className="mt-4 border-t border-white/5 pt-4">
                  <p className="mb-2 text-xs font-medium text-zinc-500">React export</p>
                  <div className="rounded bg-background-inverse p-2 font-mono text-[10px] leading-tight text-accent">
                    {"<DashboardIcon size={24} />"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
