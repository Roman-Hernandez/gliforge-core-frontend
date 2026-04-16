import ky from "ky";

const ACCESS_TOKEN_KEY = "gliforge.access-token";
const REFRESH_TOKEN_KEY = "gliforge.refresh-token";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function getAccessToken(): string | null {
  if (!canUseStorage()) {
    return null;
  }

  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  if (!canUseStorage()) {
    return null;
  }

  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens(access: string, refresh: string): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(ACCESS_TOKEN_KEY, access);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

export function clearTokens(): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export async function tryRefreshToken(): Promise<boolean> {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return false;
  }

  try {
    const response = await ky
      .post("api/v1/auth/refresh", {
        prefix: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
        json: { refreshToken },
      })
      .json() as { accessToken: string; refreshToken: string };

    setTokens(response.accessToken, response.refreshToken);
    return true;
  } catch {
    return false;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}
