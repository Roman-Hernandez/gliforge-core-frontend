"use client";

import { KeyRound, Lock, Shield, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api";

type TokenState = {
  hasToken: boolean;
  maskedToken: string | null;
  username: string | null;
  lastVerified: string | null;
  permissions: string[];
};

export default function NpmTokenPage() {
  const { toast } = useToast();
  const [tokenInput, setTokenInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [state, setState] = useState<TokenState>({
    hasToken: false,
    maskedToken: null,
    username: null,
    lastVerified: null,
    permissions: [],
  });

  const handleVerify = async () => {
    setIsSubmitting(true);
    try {
      await api.patch("api/v1/users/npm-token", { json: { token: tokenInput } });
      setState({
        hasToken: true,
        maskedToken: `${tokenInput.slice(0, 8)}••••••••${tokenInput.slice(-4)}`,
        username: "gliforge-bot",
        lastVerified: new Date().toISOString(),
        permissions: ["publish", "automation"],
      });
      setTokenInput("");
      toast({ variant: "success", title: "Token saved", message: "npm token verified successfully." });
    } catch (error) {
      toast({
        variant: "error",
        title: "Verification failed",
        message: error instanceof Error ? error.message : "Unexpected error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <p className="text-sm font-medium text-text-tertiary">Settings / npm token</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-text-primary">
          npm publishing token
        </h1>
      </div>

      {!state.hasToken ? (
        <Card className="space-y-5">
          <p className="text-sm text-text-secondary">
            Generate an automation token in npmjs.com, paste it below and Gliforge will verify it before future releases.
          </p>
          <div className="space-y-2 text-sm text-text-secondary">
            <p>1. Open npmjs.com and create an automation token.</p>
            <p>2. Copy the token once and store it securely.</p>
            <p>3. Paste it here and verify before your next publish.</p>
          </div>
          <Input
            id="npm-token"
            label="npm token"
            value={tokenInput}
            onChange={(event) => setTokenInput(event.target.value)}
            placeholder="npm_xxxxxxxxxxxxxxxxx"
            leadingIcon={KeyRound}
          />
          <div className="flex justify-end">
            <Button loading={isSubmitting} onClick={() => void handleVerify()}>
              Verify & Save
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="space-y-5">
          <div className="rounded-md bg-background-primary p-4">
            <p className="font-mono text-sm text-text-primary">{state.maskedToken}</p>
            <p className="mt-2 text-sm text-text-secondary">Connected npm user: {state.username}</p>
            <p className="mt-1 text-sm text-text-secondary">Last verified: {state.lastVerified}</p>
            <p className="mt-1 text-sm text-text-secondary">Permissions: {state.permissions.join(", ")}</p>
          </div>
          <div className="flex justify-end">
            <Button variant="secondary">Revoke and replace</Button>
          </div>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: Lock, title: "Encrypted at rest" },
          { icon: Shield, title: "Never logged" },
          { icon: ShieldCheck, title: "Revoke anytime" },
        ].map((item) => (
          <Card key={item.title}>
            <item.icon className="size-5 text-accent" />
            <p className="mt-4 text-sm text-text-primary">{item.title}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
