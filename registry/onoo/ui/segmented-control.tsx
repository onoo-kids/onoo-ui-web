"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SegmentedItem {
  value: string;
  label: React.ReactNode;
}

export interface SegmentedControlProps {
  items: SegmentedItem[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

/**
 * Segmented control with a sliding thumb — the onoo signature tab/toggle.
 * The thumb is a single absolutely-positioned element that translates by
 * index, so switching feels like one continuous motion (easeOutQuint).
 */
export function SegmentedControl({
  items,
  value,
  onValueChange,
  className,
}: SegmentedControlProps) {
  const index = Math.max(
    0,
    items.findIndex((i) => i.value === value),
  );

  return (
    <div
      className={cn(
        "relative flex w-full rounded-full bg-zinc-200/60 p-1",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 rounded-full bg-white transition-transform duration-200 ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{
          width: `calc((100% - 0.5rem) / ${items.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onValueChange(item.value)}
            aria-pressed={active}
            className={cn(
              "relative z-10 flex-1 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
              active ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-700",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
