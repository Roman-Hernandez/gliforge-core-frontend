"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Settings</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Workspace preferences
        </h1>
      </div>
      <Card className="space-y-5">
        <Input id="workspaceName" label="Workspace name" defaultValue="Gliforge Team" />
        <Input id="defaultScope" label="Default npm scope" defaultValue="@gliforge" />
        <div className="flex justify-end">
          <Button>Save preferences</Button>
        </div>
      </Card>
    </div>
  );
}
