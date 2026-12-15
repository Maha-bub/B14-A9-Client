<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# B14-A9-Client notes

Single-package Next.js 16.4.6 / React 19.3.1 App Router app (`app/`),
shadcn/ui + Tailwind v4. No monorepo, tests, or CI.

## Commands (`package.json`)

- `npm run dev` | `npm run build` | `npm run start`
- `npm run lint` (bare `eslint`, flat config) · `npm run typecheck` (`tsc --noEmit`)
- `npm run format` — Prettier, **only** `**/*.{ts,tsx}` (not CSS/JSON/MD)
- No test script exists — verify with lint → typecheck → build; don't invent one.

## Layout / entrypoints

- `app/layout.tsx` root layout (Geist fonts, `ThemeProvider`,
  `suppressHydrationWarning` for next-themes — don't remove).
  `components/theme-provider.tsx` is the `"use client"` boundary (next-themes,
  `d` key toggles dark mode outside form fields).
- Only routes: `/`, `/sign-in`, `/sign-up` (`(auth)` group is URL-transparent).
  `app/page.tsx` is still the template shell; `app/(auth)/sign-in|sign-up/page.tsx`
  are placeholder divs (components misspelled `SingInPage`/`SingUpPage`).
- Alias `@/*` → repo root (`tsconfig.json`); shadcn aliases in `components.json`.
- `hooks/` is empty (`.gitkeep` only) despite the alias existing.

## shadcn / Tailwind gotchas

- Style `base-nova`, RSC-first; add UI via `npx shadcn@latest add <name>`
  → `components/ui/`. Primitives are **Base UI** (`@base-ui/react`), not Radix.
- Tailwind v4 is CSS-first: theme in `app/globals.css`, no `tailwind.config.*`;
  PostCSS via `@tailwindcss/postcss`.
- `cn` is re-exported from the `cn` package in `lib/utils.ts` — not
  clsx/tailwind-merge. Some generated files import `cn` from `"cn"` directly.
- Prettier: no semis, double quotes, width 80, LF, `prettier-plugin-tailwindcss`
  (stylesheet `app/globals.css`, functions `cn`/`cva`). Existing auth/layout
  files violate this — run `npm run format` after edits.

## Auth & env (high-risk area)

- `lib/auth.ts` is server-only in practice: top-level `MongoClient` +
  `mongodbAdapter` (db `pizzaHub`) at import time. **Never** import it from a
  client component. Client code uses `lib/auth-client.ts` (`signIn`, `signUp`,
  `signOut`, `useSession`, with `inferAdditionalFields`). Its `import type
  { auth }` is erased at runtime — keep it type-only, never a value import.
- **No `app/api/auth/[...all]/route.ts` exists yet** — better-auth endpoints
  are not wired up. Check the Next 16 docs (block above) before adding it.
- Role logic is non-obvious (`lib/auth.ts:10-40`): `role` is server-set,
  `requestedRole` is user-supplied; any non-customer request (incl. `vendor`)
  currently gets `role: "admin"` in `databaseHooks`. Don't "fix" silently.
- Required env (`.env` is gitignored, no `.env.example`): `MONGODB_CLIENT_URI`,
  `BETTER_AUTH_URL` or `BETTER_AUTH_BASE_URL` (server), `BETTER_AUTH_BASE_URL`
  (client, falls back to `http://localhost:3000`), `GOOGLE_CLIENT_ID`,
  `GOOGLE_CLIENT_SECRET`. Note: Google keys are referenced but missing from
  the current local `.env`. `BETTER_AUTH_SECRET` is consumed by better-auth
  internally (not referenced literally — don't delete it as "unused");
  `NEXT_PUBLIC_API_BASE_URL` and `STRIPE_*` are present in `.env` but not
  referenced anywhere in source yet.
