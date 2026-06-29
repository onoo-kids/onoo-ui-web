# onoo-ui-web

The onoo **web** design system, packaged as a [shadcn registry](https://ui.shadcn.com/docs/registry) so every Next.js app pulls the same tokens and components with one command. (The Flutter design system lives in `onoo-ui`.)

Built for **Tailwind v4** + **React 19**.

## What's in here

| Item | Type | What it gives you |
|------|------|-------------------|
| `theme` | tokens | Primary `#53B2ED` (+ hover/foreground), `--background`/`--foreground`, Geist font vars, the `cursor-pointer` base fix |
| `button` | component | Pill button — `primary` / `secondary` / `ghost`, soft `active:scale` press |
| `segmented-control` | component | Tab/toggle with the sliding-thumb animation (the onoo signature) |
| `toggle` | component | Switch toggle |
| `select` | component | Custom dropdown — flat trigger, elevated floating menu, keyboard nav |
| `dropzone` | component | Dashed drag-and-drop file target that doubles as a picker |

Design language: **tone-only hierarchy** (zinc surfaces, no borders/shadows except floating menus), Heroicons, `rounded-full` actions, `easeOutQuint` motion.

## Using it in a new app

In a Next.js app with Tailwind v4 already set up:

```bash
# one-time, if the app has no components.json yet
npx shadcn@latest init

# add the theme first, then any components you want
npx shadcn@latest add https://raw.githubusercontent.com/onoo-kids/onoo-ui-web/main/public/r/theme.json
npx shadcn@latest add https://raw.githubusercontent.com/onoo-kids/onoo-ui-web/main/public/r/segmented-control.json
```

> Raw-GitHub URLs work out of the box once `public/r/*.json` is committed — **no hosting required**. If you later host the registry (Vercel / GitHub Pages), swap the host for nicer URLs.

### Optional: a namespace for short commands

Add to a consumer app's `components.json`:

```json
{
  "registries": {
    "@onoo": "https://raw.githubusercontent.com/onoo-kids/onoo-ui-web/main/public/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn@latest add @onoo/theme @onoo/button @onoo/segmented-control
```

### Example

```tsx
"use client";
import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";

export function Tabs() {
  const [tab, setTab] = useState("links");
  return (
    <SegmentedControl
      value={tab}
      onValueChange={setTab}
      items={[
        { value: "links", label: "Share links" },
        { value: "insights", label: "Insights" },
      ]}
    />
  );
}
```

## Developing the registry

Source lives in `registry/onoo/`. The manifest is `registry.json`.

```bash
npm install
npm run registry:build   # → writes public/r/*.json (commit these)
```

After editing a component or token, re-run the build and commit `public/r/`. That's what consumers fetch.

### Adding a component

1. Drop the `.tsx` in `registry/onoo/ui/`. Import the class helper from `@/lib/utils` (shadcn's `cn`).
2. Add an entry to `registry.json` (`registryDependencies: ["utils"]`, plus any npm `dependencies` like `@heroicons/react`).
3. `npm run registry:build`, commit.

## Notes

- Components depend on shadcn's `utils` (the `cn` helper) — pulled automatically into the consumer's `@/lib/utils`, so a consumer app must be shadcn-initialised.
- The Geist font isn't bundled; load it in the consuming app (e.g. `next/font`) so `--font-geist-sans` resolves. Without it the theme falls back to `system-ui`.
- `theme` ships **light tokens only** — add a `dark` block to the `theme` item in `registry.json` if/when a dark theme is needed.
