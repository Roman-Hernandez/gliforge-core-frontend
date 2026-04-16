import { PricingCards } from "@/components/landing/pricing-cards";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function PricingPage() {
  return (
    <main>
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 pt-20">
        <p className="text-sm font-medium text-text-tertiary">Pricing</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-text-primary">
          Pick the release workflow your icon system needs.
        </h1>
      </section>
      <PricingCards />
      <Footer />
    </main>
  );
}
