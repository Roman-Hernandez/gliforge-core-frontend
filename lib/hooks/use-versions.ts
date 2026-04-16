"use client";

import useSWR from "swr";

import { api, fetcher } from "@/lib/api";
import type { Version } from "@/types/api";

export function useVersions(projectId: string) {
  const { data, error, isLoading, mutate } = useSWR<Version[]>(
    projectId ? `api/v1/projects/${projectId}/versions` : null,
    fetcher,
  );

  return {
    versions: data ?? [],
    isLoading,
    error,
    mutate,
  };
}

export function useVersion(projectId: string, versionId: string) {
  const { data, error, isLoading } = useSWR<Version>(
    projectId && versionId ? `api/v1/projects/${projectId}/versions/${versionId}` : null,
    fetcher,
  );

  return {
    version: data ?? null,
    isLoading,
    error,
  };
}

export async function createVersion(
  projectId: string,
  data: Pick<Version, "type" | "changelog">,
) {
  return api.post(`api/v1/projects/${projectId}/versions`, { json: data }).json() as Promise<Version>;
}
