<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# B14-A9-Client notes

Single-package Next.js 16.4.6 / React 19.3.1 App Router client (`app/`),
shadcn/ui + Tailwind v4, better-auth + MongoDB. Git `main` →
`Maha-bub/B14-A9-Client`. Sibling `../B14-A9-Server` is separate — no server
code in this repo. No tests or CI.

## Commands (`package.json`)

- `npm run dev` | `build` | `start`; `lint` = bare `eslint` (flat config);
  `typecheck` = `tsc --noEmit`; `format` = Prettier **only** `**/*.{ts,tsx}`.
- Verify in order: targeted Prettier on touched files → lint → typecheck →
  build. Prefer `npx.cmd prettier --write <files>` over global `format` —
  global format rewrites unrelated user files (e.g. the sign-up page uses
  4-space indent from the user's editor; don't reformat it).
- No test script — don't invent one. Runtime-smoke via scripted `fetch`
  against `localhost:3000` with temp accounts; delete temp DB users after.
- Windows: PowerShell blocks `npm.ps1`/`npx.ps1` — use `npm.cmd`/`npx.cmd`.
  A short-timeout background dev server gets killed at timeout; launch
  detached (e.g. `Start-Process npm.cmd run dev`) for a persistent one.
  Port 3000 already listening usually means a dev server is running.

## Architecture / entrypoints

- `app/layout.tsx`: Geist fonts, `ThemeProvider` (`d` toggles dark mode),
  `TooltipProvider`, server-session `Header`, Sonner `Toaster`.
  `suppressHydrationWarning` on **both** `<html>` and `<body>` — don't remove
  (next-themes + browser-extension attributes).
- Routes: `/` (sections in `components/home/`: hero, featured, footer),
  `/(auth)/sign-in|sign-up`, `/api/auth/[...all]`, `/dashboard` (conditional
  index), `/dashboard/{customer,vendor,admin}` + placeholder sub-pages,
  `/dashboard/profile` + `/edit` (shared, all roles).
- **Server-first: zero `"use client"` under `app/`.** Client leaves only where
  interactive: `components/ui/*`, `theme-provider`, `password-input`
  (visibility toggle), submit buttons (`useFormStatus`), auth/route toasts,
  header leaves (`nav-links`, `profile-menu`, `mobile-nav`, `sign-out-button`),
  dashboard sidebar/page-header (`usePathname`/sidebar context), featured-grid
  category filter. Don't add `useState`/`useSession` to pages — Header and
  dashboard layout fetch the session server-side (`auth.api.getSession`),
  which makes all routes dynamic. Alias `@/*` → repo root.
- Header nav data lives in `lib/nav-links.ts` (server-safe); Header inserts a
  role-based Dashboard link. `/#menu|deals|about` anchors don't exist yet —
  only `/#featured` does. Footer is homepage-only (imported in `app/page.tsx`),
  not in the root layout. Featured/hero images are remote Unsplash URLs
  (data in `components/home/featured-pizzas.ts`) — no `next/image` config.

## Auth & dashboard rules (high-risk)

- `lib/auth.ts` is server-only: top-level `MongoClient` + `mongodbAdapter`
  (db `pizzaHub`) + `nextCookies()` plugin. Never value-import it from client
  code (`auth-client.ts` uses `import type` only — keep it type-only). Client
  `authClient` is now only used for `signOut` (profile/sign-out buttons);
  forms use Server Actions.
- Forms are Server Actions (`app/(auth)/actions.ts`,
  `app/dashboard/profile/actions.ts`) reading
  `Object.fromEntries(new FormData(formData).entries())`. Base UI
  Select/Checkbox only submit hidden inputs when given `name=` — keep
  `name="requestedRole|terms|rememberMe"`. `redirect()` throws: keep it
  outside `try` or only inside `catch`.
- Roles: `requestedRole` is user-supplied (customer/vendor/admin), DB hook
  grants that exact role; missing/invalid (social sign-up) defaults to
  `customer`. `role` is `input: false`. **Never accept `role`/`requestedRole`
  from a form** — profile edit whitelists `name`/`image` only; email locked.
- Guards (`lib/dashboard-guard.ts`): `requireDashboardRole` is strict —
  anonymous → `/sign-in?callbackURL=/dashboard/<role>` (role root, not deep
  link), wrong role → own dashboard. `requireSessionUser(path)` for shared
  profile. Conditional index `app/dashboard/page.tsx` resolves
  session→role dashboard and forwards `?toast=`. Post-auth landings default
  to `/dashboard?toast=signed-in|registered` (explicit sanitized
  `callbackURL`, `lib/safe-callback.ts`, still respected); logged-in visits
  to `/sign-in|/sign-up` redirect to `/dashboard` — that's by design.
- Errors: Server Action failures redirect `?error=` → server-rendered
  destructive `Alert` + `AuthToast`; successes use Sonner via `RouteToast`
  keys (`signed-in`, `registered`, `profile-updated`).
- Google social: keys present locally; callback
  `http://localhost:3000/api/auth/callback/google`. Social users always get
  `customer` (role Select is ignored for Google sign-up).

## shadcn / Base UI / Tailwind gotchas

- Style `base-nova`, RSC-first; add via `npx shadcn@latest add <name>` →
  `components/ui/`. Primitives are **Base UI**, not Radix: links use
  `render={<Link/>}` (no `asChild` assumptions), and `DropdownMenuLabel`
  **must** be inside `DropdownMenuGroup` or it throws `MenuGroupContext`.
- Tailwind v4 is CSS-first (`app/globals.css`, no `tailwind.config.*`);
  PostCSS via `@tailwindcss/postcss`. Custom `.hero-zoom` keyframes live
  in `globals.css`. `cn` is the `cn` package (compiled clsx+tailwind-merge
  drop-in) re-exported from `lib/utils.ts`; generated files import `"cn"`
  directly — later classes win conflicts.
- Sidebar is `fixed h-svh z-10`: dashboard offsets it under the global
  header with `top-16 h-[calc(100svh-4rem)]` (and matching provider
  `min-h` override). Collapsible-icon tooltips require the root
  `TooltipProvider`.
- `hooks/use-mobile.ts` was rewritten with `useSyncExternalStore` — the
  shadcn original (`useState`+effect) fails lint
  (`react-hooks/set-state-in-effect`). Don't revert it.
- lucide-react 1.92 has **no brand icons** (footer socials are inline SVG).
- Prettier: no semis, double quotes, width 80, LF, tailwind plugin
  (stylesheet `app/globals.css`, functions `cn`/`cva`). CSS/MD not formatted.

## Env & data

- `.env` is gitignored, no `.env.example`. Required: `MONGODB_CLIENT_URI`,
  `BETTER_AUTH_URL` or `BETTER_AUTH_BASE_URL` (client falls back to
  `http://localhost:3000`), `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
  `BETTER_AUTH_SECRET` is consumed by better-auth internally — don't delete
  it as "unused". `NEXT_PUBLIC_API_BASE_URL` and `STRIPE_*` exist in `.env`
  but are referenced nowhere in source.

## Workflow gotchas

- After architecture switches (server/client boundary changes) or a prod
  `build` while dev is running, open tabs can go blank while `curl` returns
  200 (stale HMR/Turbopack). Fix: hard reload; if it persists, restart dev
  and delete `.next/dev`.
- Imgix (Unsplash) rate-limits bursts with intermittent 404s — recheck
  singly before concluding an image URL is dead.
- Git: the user stages/commits sections themselves and the tree is often
  dirty with unrelated work. Stage only files you touched (explicit paths),
  and commit/push only when asked. `CLAUDE.md` is just `@AGENTS.md`.
