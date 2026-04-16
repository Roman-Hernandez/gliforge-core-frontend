"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useToast } from "@/components/ui/toast";
import { useAuth } from "@/lib/hooks/use-auth";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginSchema = z.infer<typeof loginSchema>;

function GithubMark() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.49 11.49 0 0 1 12 5.8c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.565 21.8 24 17.302 24 12c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"
        fill="#EA4335"
      />
      <path
        d="M16.04 18.013c-1.09.603-2.346.956-3.707.956-3.136 0-5.818-2.077-6.771-4.909L1.535 17.18c2.043 4.144 6.307 7 11.31 7 3.03 0 5.622-.924 7.558-2.513l-4.363-3.654Z"
        fill="#FBBC05"
      />
      <path
        d="M22.67 12.553c0-.854-.08-1.68-.22-2.472H12.33v4.69h5.792a4.953 4.953 0 0 1-2.146 3.242l4.363 3.654c2.551-2.353 4.025-5.814 4.025-9.114Z"
        fill="#4285F4"
      />
      <path
        d="M5.266 14.235a7.077 7.077 0 0 1 0-4.47L1.24 6.65a11.977 11.977 0 0 0 0 10.7l4.026-3.115Z"
        fill="#34A853"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginSchema) => {
    try {
      await login(values.email, values.password);
      router.push("/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error";
      toast({
        variant: "error",
        title: "Login failed",
        message: message.toLowerCase().includes("invalid")
          ? "Invalid email or password"
          : "Something went wrong while signing in",
      });
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-text-primary">Welcome back</h1>
        <p className="text-sm text-text-secondary">Access your precision iconography workspace.</p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-3">
        <button
          type="button"
          className="inner-glow flex items-center justify-center gap-3 rounded-lg bg-accent px-4 py-3 font-medium text-accent-foreground transition hover:brightness-105"
        >
          <GithubMark />
          <span>Continue with GitHub</span>
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-3 rounded-lg border border-border/60 px-4 py-3 text-text-primary transition hover:bg-background-tertiary"
        >
          <GoogleMark />
          <span>Google Account</span>
        </button>
      </div>

      <div className="relative mb-8 flex items-center">
        <div className="flex-grow border-t border-border/30" />
        <span className="mx-4 flex-shrink text-xs text-text-secondary">
          or continue with email
        </span>
        <div className="flex-grow border-t border-border/30" />
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-text-secondary"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="architect@terminal.dev"
            className="w-full rounded-lg bg-background-inverse px-4 py-3 font-mono text-sm text-text-primary outline-none ring-1 ring-border/30 transition placeholder:text-text-tertiary focus:ring-accent"
            {...register("email")}
          />
          {errors.email?.message ? <p className="text-xs text-status-failed">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-sm font-medium text-text-secondary"
            >
              Password
            </label>
            <Link
              href="/docs"
              className="text-xs font-medium text-accent transition hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="........"
              className="w-full rounded-lg bg-background-inverse px-4 py-3 pr-12 font-mono text-sm text-text-primary outline-none ring-1 ring-border/30 transition placeholder:text-text-tertiary focus:ring-accent"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-text-secondary transition hover:text-text-primary"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {errors.password?.message ? (
            <p className="text-xs text-status-failed">{errors.password.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inner-glow mt-4 w-full rounded-lg bg-accent px-4 py-3 font-bold text-accent-foreground shadow-lg shadow-accent/10 transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Signing in..." : "Sign In to Workspace"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-text-secondary">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-accent transition hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
