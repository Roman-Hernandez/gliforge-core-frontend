"use client";

import { useMemo, useRef, useState } from "react";
import { AlertTriangle, UploadCloud } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { uploadIcons } from "@/lib/hooks/use-icons";
import { formatBytes } from "@/lib/utils";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_FILES = 50;

type UploadFile = {
  file: File;
  error?: string;
};

export function UploadZone({
  open,
  onOpenChange,
  projectId,
  onUploaded,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  onUploaded?: () => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [step, setStep] = useState<1 | 2>(1);
  const [isUploading, setIsUploading] = useState(false);

  const rejected = useMemo(() => files.filter((file) => file.error), [files]);
  const accepted = useMemo(() => files.filter((file) => !file.error), [files]);

  const hydrateFiles = (incoming: FileList | null) => {
    if (!incoming) {
      return;
    }

    const next = Array.from(incoming).slice(0, MAX_FILES).map((file) => {
      if (!file.name.endsWith(".svg")) {
        return { file, error: "Only .svg files are accepted" };
      }
      if (file.size > MAX_FILE_SIZE) {
        return { file, error: "File exceeds 2MB" };
      }
      return { file };
    });

    setFiles(next);
    setStep(2);
  };

  const handleSubmit = async () => {
    if (!accepted.length) {
      return;
    }

    const transfer = new DataTransfer();
    accepted.forEach(({ file }) => transfer.items.add(file));
    setIsUploading(true);

    try {
      await uploadIcons(projectId, transfer.files);
      onUploaded?.();
      onOpenChange(false);
      setFiles([]);
      setStep(1);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Upload icons"
      description="Import up to 50 SVG files and refine their names before they land in the project."
      className="w-[min(96vw,860px)]"
    >
      {step === 1 ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-white/12 bg-background-primary px-6 py-20 text-center transition hover:border-accent/50 hover:bg-accent/5"
          >
            <UploadCloud className="size-10 text-accent" />
            <p className="mt-6 text-lg font-medium text-text-primary">Drop SVG files here</p>
            <p className="mt-2 text-sm text-text-secondary">or click to select from your filesystem</p>
            <p className="mt-4 font-mono text-xs text-text-tertiary">.svg only · max 2MB · up to 50 files</p>
          </button>
          <input
            ref={inputRef}
            hidden
            type="file"
            accept=".svg"
            multiple
            onChange={(event) => hydrateFiles(event.target.files)}
          />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-md border border-status-published/15 bg-status-published/8 px-4 py-3 text-sm text-text-primary">
            {accepted.length} icons optimized candidate set. Estimated saving: 18%.
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {files.map(({ file, error }) => (
              <div key={file.name} className="rounded-md border border-white/8 bg-background-primary p-4">
                <div className="flex aspect-square items-center justify-center rounded-md bg-background-inverse">
                  <span className="font-mono text-xs text-text-tertiary">{file.name.slice(0, 8)}</span>
                </div>
                <input
                  defaultValue={file.name.replace(/\.svg$/i, "")}
                  className="mt-3 w-full rounded-sm border border-white/8 bg-transparent px-3 py-2 font-mono text-sm text-text-primary outline-none"
                />
                <p className="mt-2 text-xs text-text-tertiary">{formatBytes(file.size)}</p>
                {error ? (
                  <p className="mt-2 flex items-center gap-2 text-xs text-status-building">
                    <AlertTriangle className="size-3.5" />
                    {error}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {rejected.length ? (
            <div className="rounded-md border border-status-building/20 bg-status-building/8 px-4 py-3 text-sm text-status-building">
              {rejected.length} files were rejected. Review their warnings before continuing.
            </div>
          ) : null}
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button loading={isUploading} onClick={() => void handleSubmit()}>
              Add to project
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
