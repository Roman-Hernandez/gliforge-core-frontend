"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";

import { api, parseApiError } from "@/lib/api";
import { clearTokens, getAccessToken, isAuthenticated, setTokens } from "@/lib/auth";
import type { AuthResponse, RegisterData, User } from "@/types/api";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

type State = {
  user: User | null;
  isLoading: boolean;
};

type Action =
  | { type: "start" }
  | { type: "finish" }
  | { type: "set-user"; payload: User | null };

const AuthContext = createContext<AuthState | undefined>(undefined);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "start":
      return { ...state, isLoading: true };
    case "finish":
      return { ...state, isLoading: false };
    case "set-user":
      return { isLoading: false, user: action.payload };
    default:
      return state;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    user: null,
    isLoading: true,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const hydrate = async () => {
      const token = getAccessToken();

      if (!token) {
        dispatch({ type: "set-user", payload: null });
        return;
      }

      dispatch({ type: "start" });

      try {
        const response = (await api.get("api/v1/auth/me").json()) as { user: User } | User;
        const user = "user" in response ? response.user : response;
        dispatch({ type: "set-user", payload: user });
      } catch {
        clearTokens();
        dispatch({ type: "set-user", payload: null });
      }
    };

    void hydrate();
  }, [hydrated]);

  const value = useMemo<AuthState>(
    () => ({
      user: state.user,
      isLoading: state.isLoading,
      isAuthenticated: hydrated && isAuthenticated(),
      login: async (email, password) => {
        dispatch({ type: "start" });
        try {
          const response = await api
            .post("api/v1/auth/login", {
              json: { email, password },
            })
            .json() as AuthResponse;

          setTokens(response.accessToken, response.refreshToken);
          dispatch({ type: "set-user", payload: response.user });
        } catch (error) {
          dispatch({ type: "finish" });
          throw new Error(await parseApiError(error));
        }
      },
      register: async (data) => {
        dispatch({ type: "start" });
        try {
          const response = await api
            .post("api/v1/auth/register", {
              json: data,
            })
            .json() as AuthResponse;

          setTokens(response.accessToken, response.refreshToken);
          dispatch({ type: "set-user", payload: response.user });
        } catch (error) {
          dispatch({ type: "finish" });
          throw new Error(await parseApiError(error));
        }
      },
      logout: async () => {
        dispatch({ type: "start" });
        try {
          await api.post("api/v1/auth/logout");
        } catch {
          // Intentionally swallow network failures so the user can still leave the session.
        } finally {
          clearTokens();
          dispatch({ type: "set-user", payload: null });
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
        }
      },
    }),
    [hydrated, state.isLoading, state.user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
