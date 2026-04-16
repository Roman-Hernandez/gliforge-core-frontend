import Link from "next/link";

const tiers = [
  {
    name: "Hobby",
    price: "$0",
    suffix: "/ forever",
    bullets: ["1 Icon Project", "Up to 50 Icons", "Public NPM Publish"],
  },
  {
    name: "Pro",
    price: "$12",
    suffix: "/ mo",
    bullets: ["Unlimited Projects", "Unlimited Icons", "Private NPM Packages", "Team Collaboration"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    bullets: ["SSO / SAML Support", "Custom CI/CD Pipelines", "Dedicated Support", "SLA Agreements"],
  },
];

export function PricingCards() {
  return (
    <section className="mx-auto mb-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-text-primary md:text-5xl">Scalable architecture</h2>
        <p className="text-sm font-medium text-text-tertiary">
          Transparent pricing for every stage
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative flex flex-col rounded-xl border p-8 ${
              tier.featured
                ? "border-accent/20 bg-background-tertiary"
                : "border-white/5 bg-background-secondary"
            }`}
          >
            {tier.featured ? (
              <div className="absolute -top-3 right-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                Recommended
              </div>
            ) : null}
            <h3 className={`mb-2 text-sm font-semibold ${tier.featured ? "text-accent" : "text-text-tertiary"}`}>
              {tier.name}
            </h3>
            <div className="mb-6 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-text-primary">{tier.price}</span>
              {tier.suffix ? <span className="text-sm text-text-tertiary">{tier.suffix}</span> : null}
            </div>
            <div className="mb-8 flex-1 space-y-4">
              {tier.bullets.map((bullet) => (
                <p key={bullet} className="flex gap-2 text-sm text-text-secondary">
                  <span className="text-accent">+</span>
                  <span>{bullet}</span>
                </p>
              ))}
            </div>
            <Link
              href="/register"
              className={`inline-flex h-12 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold transition ${
                tier.featured
                  ? "inner-glow bg-accent text-accent-foreground hover:bg-accent-hover"
                  : "border border-white/10 bg-background-tertiary text-text-primary hover:bg-background-tertiary/80"
              }`}
            >
              {tier.name === "Enterprise" ? "Contact Sales" : tier.name === "Pro" ? "Go Pro" : "Start Free"}
            </Link>
          </div>
        ))}
      </div>

      <div className="relative mt-32 overflow-hidden rounded-2xl border border-accent/20 bg-accent/10 p-12 text-center">
        <div className="relative z-10">
          <h2 className="mb-6 text-3xl font-bold text-text-primary md:text-5xl">Ship your icons faster</h2>
          <p className="mx-auto mb-10 max-w-xl text-lg text-text-secondary">
            Join the new standard of iconography management. Stop fighting configurations and start shipping code.
          </p>
          <Link
            href="/register"
            className="inner-glow inline-flex rounded-lg bg-accent px-10 py-4 font-sans text-base font-semibold text-accent-foreground transition hover:bg-accent-hover"
          >
            Get Started for Free
          </Link>
        </div>
        <div className="absolute -right-24 -bottom-24 size-64 rounded-full bg-accent/20 blur-[100px]" />
      </div>
    </section>
  );
}
