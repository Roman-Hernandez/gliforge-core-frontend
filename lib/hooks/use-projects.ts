"use client";

import useSWR from "swr";

import { api, fetcher } from "@/lib/api";
import type { PaginatedResponse, Project } from "@/types/api";

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR<PaginatedResponse<Project> | Project[]>(
    "api/v1/projects",
    fetcher,
  );

  const projects = Array.isArray(data) ? data : data?.data ?? [];

  return { projects, isLoading, error, mutate };
}

export function useProject(projectId: string) {
  const { data, error, isLoading, mutate } = useSWR<Project>(
    projectId ? `api/v1/projects/${projectId}` : null,
    fetcher,
  );

  return { project: data ?? null, isLoading, error, mutate };
}

export async function createProject(data: Partial<Project>) {
  return api.post("api/v1/projects", { json: data }).json() as Promise<Project>;
}

export async function updateProject(id: string, data: Partial<Project>) {
  return api.patch(`api/v1/projects/${id}`, { json: data }).json() as Promise<Project>;
}

export async function deleteProject(id: string) {
  await api.delete(`api/v1/projects/${id}`);
}
