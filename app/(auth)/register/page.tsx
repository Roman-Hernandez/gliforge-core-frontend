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

const registerSchema = z
  .object({
    name: z.string().min(2, "Minimum 2 characters"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Minimum 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { register: registerAccount } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterSchema) => {
    try {
      await registerAccount(values);
      router.push("/dashboard/onboarding");
    } catch (error) {
      toast({
        variant: "error",
        title: "Registration failed",
        message: error instanceof Error ? error.message : "Unexpected error",
      });
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center">
      <div className="mb-8">
        <p className="mb-3 text-sm font-medium text-accent">
          Workspace Setup
        </p>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-text-primary">
          Start forging
        </h1>
        <p className="text-sm text-text-secondary">
          Create your workspace and prepare the first icon package for upload and release.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label
            htmlFor="name"
            className="text-sm font-medium text-text-secondary"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ada Lovelace"
            className="w-full rounded-lg bg-background-inverse px-4 py-3 text-sm text-text-primary outline-none ring-1 ring-border/30 transition placeholder:text-text-tertiary focus:ring-accent"
            {...register("name")}
          />
          {errors.name?.message ? <p className="text-xs text-status-failed">{errors.name.message}</p> : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-text-secondary"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="team@gliforge.dev"
            className="w-full rounded-lg bg-background-inverse px-4 py-3 font-mono text-sm text-text-primary outline-none ring-1 ring-border/30 transition placeholder:text-text-tertiary focus:ring-accent"
            {...register("email")}
          />
          {errors.email?.message ? <p className="text-xs text-status-failed">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-text-secondary"
          >
            Password
          </label>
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

        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-text-secondary"
          >
            Confirm password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="........"
              className="w-full rounded-lg bg-background-inverse px-4 py-3 pr-12 font-mono text-sm text-text-primary outline-none ring-1 ring-border/30 transition placeholder:text-text-tertiary focus:ring-accent"
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((value) => !value)}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-text-secondary transition hover:text-text-primary"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          </div>
          {errors.confirmPassword?.message ? (
            <p className="text-xs text-status-failed">{errors.confirmPassword.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inner-glow mt-4 w-full rounded-lg bg-accent px-4 py-3 font-bold text-accent-foreground shadow-lg shadow-accent/10 transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-accent transition hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
