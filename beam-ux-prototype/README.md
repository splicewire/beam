# @splicewire/beam-ux-prototype

The repo-agnostic runtime for the **rushing-prototype** UX-prototyping system (Beam free-tier arm;
ADR-0116 rehome-ui). Prototype UX in any React+Vite host the way splicewire does: real `@/`
components rendered **read-only over colocated fixtures**, auto-mounted at `/_prototype/<slug>`,
browseable via a gallery, and fenced from production by a build-time boundary assertion.

The one **load-bearing seam** — `import.meta.glob('../_prototype/**/*.tsx')`, a Vite compile-time
macro — stays at the host call site and **cannot** live in this package. Everything around it (the
discovery filter, the slug parse, the lazy resolve, the generic chrome, the boundary CLI) is
packaged so it stops being copy-pasted runtime that drifts per repo.

## Install

```jsonc
// host package.json
"@splicewire/beam-ux-prototype": "^0.1.0"
```

Peer deps (host-provided, single-instance): `react`, `react-router`, `lucide-react`, and the
`@schemastud/ui` shadcn foundation.

## `createPrototypeRoutes(glob, opts?)`

Wire the auto-discovery into your router. The host writes the glob (it must stay at the call site)
and keeps the `import.meta.env.DEV` guard so the whole branch tree-shakes out of production:

```tsx
import { createPrototypeRoutes } from '@splicewire/beam-ux-prototype';

export const router = createBrowserRouter([
    ...(import.meta.env.DEV
        ? createPrototypeRoutes(
              import.meta.glob<Record<string, unknown>>('../_prototype/**/*.tsx'),
          )
        : []),
    // …the app's real routes
]);
```

- Discovers every `_prototype/**/*.tsx`, skipping `_`-prefixed subdirs (`_chrome`, `_fixtures`).
- Route slug = filename minus `.tsx` minus an optional `ar`/ticket-number prefix — so a file moving
  into a per-effort subdir keeps its URL.
- Each module must export a `*Prototype` component (or a `default`).
- `opts.namespace` defaults to `/_prototype`.

## Generic chrome

Three brand-free prototyping components ship from the package (`import { … } from
'@splicewire/beam-ux-prototype'`):

- **`Gallery`** — the clickable index. Takes the same `glob` prop; `createPrototypeRoutes`
  auto-mounts it at the namespace root, so you get it for free (opt out with `{ gallery: false }`).
- **`VariantBar`** — the floating `?variant=` switcher (needs only `cn`).
- **`SettingsFrame`** — the Settings meta-area two-column layout; takes its sub-nav `tabs` as a prop
  (host-owned nav data — nothing is imported from a host `nav.ts`).
- **`PrototypeDesk`** (+ `Crumb`) — the rail + topbar + main + overlay desk shell. Its two host
  couplings are injected: a `BrandComponent?` prop (the rail brand lockup) and a `nav: NavGroup[]`
  prop (host-owned rail data). Ships **no stylesheet** — it references host CSS tokens by classname.

### `PrototypeDesk` CSS token contract

`PrototypeDesk` references these host-defined Tailwind/CSS custom-property tokens by classname (ADR
-0116: the package ships no bespoke CSS). A host **must** define them in its own `:root` (splicewire
does, in `ui/src/index.css`):

| Token (classname) | Role |
| --- | --- |
| `bg-sidebar-deep` / `--sidebar-deep` | rail background |
| `text-sidebar-foreground` / `--sidebar-foreground` | rail text |
| `text-sidebar-active-foreground` / `--sidebar-active-foreground` | active/brand text |
| `bg-sidebar-accent` / `--sidebar-accent` | active row + chip fill |
| `border-sidebar-primary` / `--sidebar-primary` | active row accent + proposed-delta ring |
| `bg-sidebar-avatar` / `--sidebar-avatar` | identity avatar fill |
| `dotted-bg` utility (reads `--dotted-dot`) | the `canvas="dotted"` work surface |
| `bg-background` | the `canvas="flat"` Settings/meta surface |

Each accepts an optional `cn` override; `Gallery`/`SettingsFrame` type their data off the package's
`NavTab`/`VariantSpec` shapes. `Gallery` uses `react-router`'s `Link` — **dedupe `react-router` in
the host** (Vite `resolve.dedupe`) so a `file:`-linked build binds the app's single router context.

## Injection contract

| What | Who provides it | Notes |
| --- | --- | --- |
| the glob result | **host** (required) | Vite macro; must stay at the call site |
| `react` / `react-router` / `lucide-react` / `@schemastud/ui` | host peer deps | single-instance (dedupe `react-router`) |
| `cn` | bundled default, overridable | dependency-free; pass your own for Tailwind conflict de-dup |

A `lint:imports` deny-list gate (`npm run lint:imports`) guarantees no `@/` app-local import leaks
back into the package.

## `beam-verify-prototype-boundary` (CLI)

Turns "prototypes never ship" into a build-time **assertion**: it runs the host's production build
and fails if any prototype code (or a `/_prototype/` route string) survived the DEV-guard
tree-shake. Wire it as the host's boundary script:

```jsonc
// host package.json
"scripts": { "beam:verify-prototype-boundary": "beam-verify-prototype-boundary" },
"prototype": { "outDir": "../public/ui" }  // build output the CLI scans
```

| Flag | Default | Meaning |
| --- | --- | --- |
| `--out-dir <path>` | `prototype.outDir` in host `package.json` | build output dir to scan (relative to cwd) |
| `--tokens <a,b>` | `/_prototype/,_prototype` | comma-separated forbidden tokens |
| `--build-command <cmd>` | `npm run build` | the host build to run first |
| `--no-build` | (off) | skip the build; assert against an existing `--out-dir` |

Run it from the host UI package root; paths resolve relative to that cwd.

## Co-dev install note

This app consumes the package as a `file:` link inside an **npm workspace** (the repo root is the
workspace root). Always run `npm install` at the **workspace root**, never inside a member like
`ui/` — a member-level install mis-resolves hoisted transitive deps (e.g. duplicates
`prosemirror-view` across the co-dev tree) and can leave a `tsc -b` type clash in unrelated files.

> More chrome (`Gallery`, `VariantBar`, `SettingsFrame`, `PrototypeDesk`) lands in subsequent
> tickets of the extraction; this README grows with them.

### Responsive desk and reusable rail

`PrototypeDesk` owns its responsive navigation. Below `breakpoint` (900 CSS pixels by default),
the rail opens from the top-bar menu as a modal drawer. Escape, Close, or choosing a nav item
closes it and restores focus to the menu; Tab stays in the drawer. At the breakpoint and above,
the rail is inline. The top bar and actions wrap. Hosts supply brand/nav and tokens without
selecting package DOM structure. `Rail` and `RailProps` are exported for custom chrome;
`onSelect(key)` reports a choice and `cn` is optional.

Run `node beam-ux-prototype/scripts/verify-desk.mjs` from the workspace root for the isolated
browser interaction proof (1440/390, dismissals, focus and custom breakpoint).
