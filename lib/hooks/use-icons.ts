"use client";

import useSWR from "swr";

import { api, fetcher } from "@/lib/api";
import type { Icon, UploadResult } from "@/types/api";

type PaginatedIconsResponse = {
  items: Icon[];
  total: number;
  page: number;
  limit: number;
};

type IconParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
};

function toQuery(params?: IconParams) {
  if (!params) {
    return "";
  }

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value != null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export function useIcons(projectId: string, params?: IconParams) {
  const key = projectId ? `api/v1/projects/${projectId}/icons${toQuery(params)}` : null;
  const { data, error, isLoading, mutate } = useSWR<PaginatedIconsResponse>(key, fetcher);

  return {
    icons: data?.items ?? [],
    total: data?.total ?? 0,
    isLoading,
    error,
    mutate,
  };
}

export async function uploadIcons(projectId: string, files: FileList): Promise<UploadResult> {
  const formData = new FormData();
  Array.from(files).forEach((file) => {
    formData.append("files", file);
  });

  return api
    .post(`api/v1/projects/${projectId}/icons/upload`, { body: formData })
    .json() as Promise<UploadResult>;
}

export async function renameIcon(projectId: string, iconId: string, name: string) {
  return api
    .patch(`api/v1/projects/${projectId}/icons/${iconId}`, {
      json: { name },
    })
    .json() as Promise<Icon>;
}

export async function deleteIcon(projectId: string, iconId: string) {
  await api.delete(`api/v1/projects/${projectId}/icons/${iconId}`);
}

export async function bulkDeleteIcons(projectId: string, iconIds: string[]) {
  await api.delete(`api/v1/projects/${projectId}/icons`, {
    json: { iconIds },
  });
}
