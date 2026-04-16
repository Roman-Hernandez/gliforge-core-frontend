"use client";

import { Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Snippet = {
  label: string;
  code: string;
  language: string;
};

type Props = {
  code?: string;
  language?: string;
  showCopy?: boolean;
  snippets?: Snippet[];
};

const keywordPattern =
  /\b(import|from|export|const|let|await|return|function|class|new|if|else|async|type)\b/g;

function highlightCode(code: string) {
  return code.split("\n").map((line, index) => {
    const html = line
      .replace(/("[^"]*"|'[^']*')/g, '<span class="text-emerald-300">$1</span>')
      .replace(/(`[^`]*`)/g, '<span class="text-sky-300">$1</span>')
      .replace(keywordPattern, '<span class="text-fuchsia-300">$1</span>');

    return (
      <div
        key={`${line}-${index}`}
        className="grid grid-cols-[2rem_1fr] gap-4"
        dangerouslySetInnerHTML={{
          __html: `<span class="text-zinc-500">${String(index + 1).padStart(2, "0")}</span><span>${html || " "}</span>`,
        }}
      />
    );
  });
}

function CodePane({
  code,
  language,
  showCopy,
}: {
  code: string;
  language: string;
  showCopy: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => highlightCode(code), [code]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2_000);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-white/6 bg-[#0b0d0b]">
      <div className="flex items-center justify-between border-b border-white/6 bg-white/[0.03] px-4 py-3">
        <span className="text-xs font-medium text-text-tertiary">
          {language}
        </span>
        {showCopy ? (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-sm px-2 py-1 text-xs text-text-secondary transition hover:bg-white/5 hover:text-text-primary"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        ) : null}
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-sm leading-7 text-zinc-100">
        <code>{lines}</code>
      </pre>
    </div>
  );
}

export function CodeBlock({ code, language = "bash", showCopy = true, snippets }: Props) {
  if (snippets?.length) {
    return (
      <Tabs defaultValue={snippets[0].label} className="space-y-4">
        <TabsList className="gap-2 border-0">
          {snippets.map((snippet) => (
            <TabsTrigger
              key={snippet.label}
              value={snippet.label}
              className={cn(
                "rounded-full border border-white/8 px-3 py-1.5 text-xs data-[state=active]:border-accent data-[state=active]:bg-accent/10",
              )}
            >
              {snippet.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {snippets.map((snippet) => (
          <TabsContent key={snippet.label} value={snippet.label} className="pt-0">
            <CodePane code={snippet.code} language={snippet.language} showCopy={showCopy} />
          </TabsContent>
        ))}
      </Tabs>
    );
  }

  return <CodePane code={code ?? ""} language={language} showCopy={showCopy} />;
}
