"use client";

import { Card } from "@/components/ui/card";

export default function ActivityPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Activity</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Workspace activity
        </h1>
      </div>
      <Card>
        <p className="text-sm text-text-secondary">Recent icon uploads, version bumps and npm publish events will appear here.</p>
      </Card>
    </div>
  );
}
