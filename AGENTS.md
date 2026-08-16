<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# CatLium

Marketing site for CatLium Consultancy. Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui on `@base-ui/react`, GSAP + Lenis animations. Not a monorepo (`pnpm-workspace.yaml` has `packages: []`).

## Setup & commands

- `node_modules` is NOT installed in this checkout — run `pnpm install` first (pnpm only; Next 16 requires Node >= 20.9).
- `pnpm dev` / `pnpm build` / `pnpm start` — standard Next commands.
- `pnpm lint` (eslint) and `pnpm typecheck` (`tsc --noEmit`) are the verification commands — run both after changes. There is no test runner.
- `pnpm format` — prettier write over `**/*.{ts,tsx}`.

## Code conventions

- Path alias `@/*` -> repo root.
- No semicolons, double-quoted strings, `trailingComma: "es5"` (see `.prettierrc`); prettier-plugin-tailwindcss sorts classes in `cn`/`cva` calls.
- Tailwind v4: no `tailwind.config` — theme/tokens live in `app/globals.css` (`@theme`). Dark mode via `.dark` class + next-themes.
- shadcn/ui components are built on `@base-ui/react`, NOT Radix. `components.json` (style `base-nova`, icon lib `lucide`) is the source of truth; add primitives with `npx shadcn@latest add <name>` into `components/ui/`.

## Architecture

- `features/<name>/` — self-contained page sections (hero, services, technologies, marketing/why-choose): each has `components/`, optional `hooks/`, `data.ts`, `types.ts`, and a barrel `index.ts` exporting the public component. New sections follow this shape.
- `components/` — shared UI: `ui/` (shadcn), `layout/` (navbar, footer), `marketing/` (section/heading/glass-card), `animation/` (smooth-scroll).
- `hooks/` — shared hooks; `lib/` — `cn`, GSAP and Lenis singletons; `constants/site.ts` — siteConfig (nav links, services, socials).
- `app/page.tsx` composes features; `app/layout.tsx` wraps children in `SmoothScroll`.

## Animations (GSAP + ScrollTrigger + Lenis)

- Import GSAP/Lenis only through the singletons in `lib/gsap.ts` / `lib/lenis.ts`; call `initializeGsap()` before use (SSR-safe, no-ops on the server).
- Section entrance animations go through `useSectionAnimation` (`hooks/use-section-animation.tsx`) — a ScrollTrigger timeline, `once: true` by default.
- `SmoothScroll` in the root layout wires Lenis to `gsap.ticker`; don't add another Lenis instance.
