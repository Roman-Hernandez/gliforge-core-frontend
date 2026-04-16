"use client";

import Link from "next/link";

import { Card } from "@/components/ui/card";

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Onboarding step 1</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Connect your release workflow
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {["Create project", "Upload icons", "Verify npm token"].map((item) => (
          <Card key={item} variant="hover">
            <p className="font-medium text-text-primary">{item}</p>
            <p className="mt-3 text-sm text-text-secondary">Guided onboarding step inspired by the Stitch onboarding canvas.</p>
          </Card>
        ))}
      </div>
      <Link
        href="/projects/new"
        className="inline-flex h-11 items-center justify-center rounded-sm bg-accent px-4 text-sm font-medium text-accent-foreground shadow-glow transition hover:bg-accent-hover"
      >
        Continue
      </Link>
    </div>
  );
}
