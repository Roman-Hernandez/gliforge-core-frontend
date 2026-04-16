"use client";

import { Card } from "@/components/ui/card";

export default function TeamSettingsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Settings / team</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Team access
        </h1>
      </div>
      <Card>
        <p className="text-sm text-text-secondary">Team management will connect here once collaboration endpoints are exposed.</p>
      </Card>
    </div>
  );
}
