"use client";

import * as React from "react";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

export interface DropzoneProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  label?: string;
  className?: string;
}

/**
 * Dashed drop target that doubles as a file picker. Tints to primary while a
 * drag is over it. Resets the input after each pick so the same file can be
 * chosen again.
 */
export function Dropzone({
  onFiles,
  accept,
  multiple = false,
  label = "Select your files",
  className,
}: DropzoneProps) {
  const [dragging, setDragging] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        onFiles(Array.from(e.dataTransfer.files));
      }}
      className={cn(
        "flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 transition-colors",
        dragging
          ? "border-primary bg-primary/5"
          : "border-zinc-400 hover:bg-zinc-50",
        className,
      )}
    >
      <ArrowUpTrayIcon
        className={cn(
          "h-10 w-10 transition-colors",
          dragging ? "text-primary" : "text-zinc-400 opacity-60",
        )}
      />
      <span
        className={cn(
          "max-w-full truncate text-base",
          dragging ? "text-primary" : "text-zinc-400",
        )}
      >
        {dragging ? "Drop to upload" : label}
      </span>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          onFiles(Array.from(e.target.files ?? []));
          if (inputRef.current) inputRef.current.value = "";
        }}
      />
    </label>
  );
}
