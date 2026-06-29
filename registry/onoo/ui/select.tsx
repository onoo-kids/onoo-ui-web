"use client";

import * as React from "react";
import { ChevronDownIcon, CheckIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  /** Dim leading label inside the trigger (e.g. "Expires"). */
  label?: string;
  placeholder?: string;
  className?: string;
}

/**
 * Custom dropdown — flat zinc trigger, elevated floating menu (the one
 * deliberate shadow in the otherwise tone-only hierarchy). Closes on outside
 * pointer / Escape, arrow keys move the selection.
 */
export function Select({
  options,
  value,
  onValueChange,
  label,
  placeholder,
  className,
}: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function onTriggerKeyDown(e: React.KeyboardEvent) {
    const idx = options.findIndex((o) => o.value === value);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const next = e.key === "ArrowDown" ? idx + 1 : idx - 1;
      const clamped = Math.max(0, Math.min(options.length - 1, next));
      onValueChange(options[clamped].value);
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center gap-2 rounded-xl bg-zinc-100 px-3 py-2 text-sm transition focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {label && <span className="flex-1 text-left text-zinc-400">{label}</span>}
        <span
          className={cn(
            "flex items-center gap-1 text-zinc-950",
            !label && "flex-1 text-left",
          )}
        >
          {current ? (
            current.label
          ) : (
            <span className="text-zinc-400">{placeholder}</span>
          )}
          <ChevronDownIcon
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-150",
              open && "rotate-180",
            )}
          />
        </span>
      </button>

      <ul
        role="listbox"
        className={cn(
          "absolute left-0 right-0 top-full z-20 mt-1 origin-top rounded-xl bg-white p-1 shadow-lg ring-1 ring-black/5 transition duration-150 ease-out",
          open
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0",
        )}
      >
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <li key={o.value}>
              <button
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onValueChange(o.value);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-zinc-100"
              >
                <span className={cn("flex-1", selected && "font-medium")}>
                  {o.label}
                </span>
                {selected && <CheckIcon className="h-4 w-4 text-primary" />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
