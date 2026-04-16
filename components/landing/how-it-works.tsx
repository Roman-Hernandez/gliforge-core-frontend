const steps = [
  {
    step: "01",
    title: "Bulk Upload SVGs",
    copy: "Simply drag and drop your exported assets. We automatically clean paths and normalize viewboxes.",
  },
  {
    step: "02",
    title: "Configure Build",
    copy: "Choose output formats. We generate TypeScript definitions, React components and Svelte wrappers instantly.",
  },
  {
    step: "03",
    title: "One-Click Publish",
    copy: "Authentication with npm is handled securely. Version your library and ship to production-ready CDNs.",
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto mb-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-text-primary md:text-5xl">
          From SVG to npm in three steps
        </h2>
        <p className="text-sm font-medium text-text-tertiary">
          Industrial grade automation
        </p>
      </div>
      <div className="grid gap-12 md:grid-cols-3">
        {steps.map((item, index) => (
          <div key={item.step} className="group">
            <div className="mb-6 h-[240px] overflow-hidden rounded-xl border border-white/5 bg-background-secondary">
              <div className="relative h-full w-full">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(62,207,142,0.22),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent)]" />
                <div className="absolute inset-6 rounded-lg border border-white/6 bg-background-inverse/70" />
                <div className="absolute inset-x-10 top-10 h-8 rounded border border-white/6 bg-background-secondary/60" />
                <div className="absolute inset-x-12 top-24 grid grid-cols-4 gap-3">
                  {Array.from({ length: 8 }).map((_, visualIndex) => (
                    <div
                      key={visualIndex}
                      className={`aspect-square rounded-md border ${
                        visualIndex === index + 2
                          ? "border-accent/40 bg-accent/10"
                          : "border-white/6 bg-background-secondary/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            <span className="mb-2 block font-mono text-xs text-accent">Step {item.step}</span>
            <h3 className="mb-3 text-xl font-bold tracking-tight text-text-primary">{item.title}</h3>
            <p className="text-sm leading-relaxed text-text-secondary">{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
