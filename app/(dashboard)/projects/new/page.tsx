"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { createProject } from "@/lib/hooks/use-projects";

export default function NewProjectPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [packageName, setPackageName] = useState("@gliforge/icons");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const project = await createProject({
        name,
        packageName,
        frameworks: ["react", "vue", "svelte"],
        status: "active",
      });
      toast({ variant: "success", title: "Project created", message: "Your workspace is ready." });
      router.push(`/projects/${project.id}`);
    } catch (error) {
      toast({
        variant: "error",
        title: "Project creation failed",
        message: error instanceof Error ? error.message : "Unexpected error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">New project</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          Create an icon library shell
        </h1>
      </div>
      <Card className="space-y-5">
        <Input id="name" label="Project name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input
          id="packageName"
          label="Package name"
          value={packageName}
          onChange={(e) => setPackageName(e.target.value)}
        />
        <div className="flex justify-end">
          <Button loading={isSubmitting} onClick={() => void handleSubmit()}>
            Create project
          </Button>
        </div>
      </Card>
    </div>
  );
}
