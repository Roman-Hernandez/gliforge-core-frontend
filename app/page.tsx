import type { Metadata } from "next";

import { CodeShowcase } from "@/components/landing/code-showcase";
import { FeatureStrip } from "@/components/landing/feature-strip";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PricingCards } from "@/components/landing/pricing-cards";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "Gliforge - Publish icon libraries to npm in seconds",
  description:
    "Create, manage and publish production-ready React, Vue and Svelte icon libraries without writing a single line of configuration",
  openGraph: {
    title: "Gliforge",
    description:
      "Create, manage and publish production-ready React, Vue and Svelte icon libraries without writing a single line of configuration",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gliforge",
  applicationCategory: "DeveloperApplication",
  offers: { "@type": "Offer", price: "0" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-28">
        <Navbar />
        <Hero />
        <FeatureStrip />
        <HowItWorks />
        <CodeShowcase />
        <PricingCards />
        <Footer />
      </main>
    </>
  );
}
