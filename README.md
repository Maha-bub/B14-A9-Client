# PizzaHub Frontend

Next.js 16 (App Router) + React 19 + TypeScript client for the PizzaHub
pizza marketplace, with Tailwind CSS v4, shadcn/ui (Base UI) and Better Auth.
The business API lives in the sibling backend repo (`../B14-A9-Server`,
Express + MongoDB) — see its `PROJECT_CONTEXT.md` for the full system,
API reference, collections and environment variables.

## Commands (Windows PowerShell: use `npm.cmd`)

```powershell
npm.cmd run dev        # http://localhost:3000
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npx.cmd prettier --write <touched files>   # don't run the global format script
```

There is no test script. Verify with lint → typecheck → build, and runtime
smoke requests against `localhost:3000` with throwaway accounts.

## Routes

- Public: `/` (hero, featured, how-it-works, footer), `/menu` (search /
  filter / sort / pagination over approved pizzas), `/pizzas/[id]`,
  `/cart` (localStorage cart + checkout)
- Auth: `/sign-in`, `/sign-up` (customer/vendor only — admin accounts are
  created server-side), `/api/auth/[...all]` (Better Auth)
- Dashboards (role-guarded, server-side): `/dashboard/customer`
  (orders, addresses), `/dashboard/vendor` (products CRUD, orders,
  analytics, store, Premium via Stripe), `/dashboard/admin` (users,
  product approvals, orders, stats), plus shared `/dashboard/profile`.

## Architecture notes

- Server Components first: zero `"use client"` under `app/`; interactivity
  lives in small client leaves under `components/` (cart, product forms,
  order/product actions, admin controls, upload field).
- `lib/api-server.ts` fetches the backend from Server Components forwarding
  the session cookie; `lib/api.ts` holds shared types and the browser-side
  `clientApi()` helper. No business APIs are implemented in Next.js.
- Better Auth config is server-only (`lib/auth.ts`); never import it from
  client code (type-only imports only, as in `lib/auth-client.ts`).
- Env names are documented in `.env.example` (placeholders only — never
  commit real values).

## UI conventions

- Brand accent `#E4572E`; shadcn `base-nova` on Base UI primitives
  (`render={<Link/>}`, no Radix assumptions); `DropdownMenuLabel` must sit
  inside `DropdownMenuGroup`.
- Tailwind v4 is CSS-first (`app/globals.css`); Prettier: no semicolons,
  double quotes, width 80.
- `suppressHydrationWarning` on `<html>` and `<body>` — do not remove.
