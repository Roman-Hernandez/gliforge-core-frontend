import ky, { HTTPError } from "ky";

import { clearTokens, getAccessToken, tryRefreshToken } from "@/lib/auth";
import type { ApiError } from "@/types/api";

export const api = ky.create({
  prefix: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
  timeout: 30_000,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const token = getAccessToken();
        if (token) {
          request.headers.set("Authorization", `Bearer ${token}`);
        }
      },
    ],
    afterResponse: [
      async ({ response }) => {
        if (response.status === 401 && typeof window !== "undefined") {
          const refreshed = await tryRefreshToken();

          if (!refreshed) {
            clearTokens();
            window.location.href = "/login";
          }
        }
      },
    ],
  },
});

export async function parseApiError(error: unknown) {
  if (error instanceof HTTPError) {
    try {
      const payload = (await error.response.clone().json()) as ApiError;
      return payload.message || payload.error || "Request failed";
    } catch {
      return error.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
}

export async function fetcher<T>(path: string) {
  return api.get(path).json() as Promise<T>;
}
