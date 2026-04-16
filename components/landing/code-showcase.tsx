export function CodeShowcase() {
  const lines = [
    "npm install @yourorg/icons-react",
    "# or yarn add / pnpm add",
    "import { ArrowRight } from '@yourorg/icons-react';",
    "function App() {",
    "  return <ArrowRight size={24} />;",
    "}",
  ];

  return (
    <section className="mx-auto mb-32 max-w-7xl px-6">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-bold text-text-primary">Developer-Native Experience</h2>
          <p className="mb-8 text-lg text-text-secondary">
            We do not just export icons; we build the infrastructure. Get auto-generated READMEs,
            semantic versioning and tree-shakable packages out of the box.
          </p>
          <ul className="space-y-4">
            {[
              "Automatic TypeScript Definitions",
              "Optimized SVG (SVGO) Pipeline",
              "Multi-Framework Compilation",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-text-primary">
                <span className="text-accent">+</span>
                <span className="text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-background-inverse shadow-2xl">
          <div className="no-scrollbar flex gap-4 overflow-x-auto bg-background-secondary px-4 py-3">
            {["bash", "React", "Vue", "Svelte"].map((tab, index) => (
              <button
                key={tab}
                type="button"
                className={`border-b-2 pb-1 text-sm font-medium ${
                  index === 0 ? "border-accent text-accent" : "border-transparent text-text-tertiary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-8 font-mono text-sm leading-relaxed">
            {lines.map((line, index) => (
              <div
                key={line}
                className={`flex gap-4 ${
                  index === 0 ? "" : index === 2 || index === 3 ? "mt-6" : "mt-2"
                }`}
              >
                <span className="text-zinc-700">{index + 1}</span>
                <span className="text-zinc-300">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
