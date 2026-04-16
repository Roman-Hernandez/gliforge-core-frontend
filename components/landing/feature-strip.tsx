import { Blocks, GitBranchPlus, Globe, Rocket, Users } from "lucide-react";

const features = [
  { icon: Blocks, title: "React and Vue support" },
  { icon: Rocket, title: "Auto npm publish" },
  { icon: GitBranchPlus, title: "Version control" },
  { icon: Users, title: "Team collaboration" },
  { icon: Globe, title: "Open source core" },
];

export function FeatureStrip() {
  return (
    <section id="features" className="mb-24 overflow-hidden border-y border-white/5 bg-background-secondary">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-12 opacity-70">
        {features.map((feature) => (
          <div key={feature.title} className="flex items-center gap-2">
            <feature.icon className="size-4 text-accent" />
            <span className="text-sm font-medium text-text-primary">
              {feature.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
