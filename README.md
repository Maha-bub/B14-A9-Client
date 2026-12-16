# 🍕 PizzaHub — Client (Frontend)

PizzaHub is a three-role pizza marketplace (**customer · vendor · admin**):
customers browse and order from local pizzerias, vendors publish and fulfil
menu items, and admins moderate users, products and orders.

This repository is the **frontend only** (Next.js). The business API lives in
the sibling backend repo [`Maha-bub/B14-A9-Server`](Maha-bub/B14-A9-Server) — see its
`README.md` / `PROJECT_CONTEXT.md` for endpoints, collections and backend
setup. The two repos are independent: never merge them.

---

## ✨ Features

### Public storefront

- Polished homepage: hero, featured pizzas (loaded from the real catalog),
  "How PizzaHub works", footer
- `/menu` — browse **approved** pizzas with search by name, category and
  **location** filters, price-range filter, sorting (price ↑/↓, newest,
  top rated) and pagination
- `/menu/[id]` — pizza details: price, category, vendor, availability,
  add-to-cart (**private**: anonymous visitors are redirected to sign-in
  and return here after login; legacy `/pizzas/[id]` redirects to it)
- Header cart with item-count badge (guest cart supported)
- Loading skeletons for homepage/menu/item/dashboard/cart fetches, a custom
  404 page, an error boundary for failed requests, and explicit
  "server unreachable" states — missing records show the 404 page

### Cart & checkout

- LocalStorage cart: add/remove, quantity +/−, per-vendor grouping preview
- Checkout with delivery name/phone/address; the **backend re-prices every
  item server-side** (client-sent prices are never trusted) and creates one
  order per vendor; cash on delivery

### Authentication & roles

- Email/password + **Google sign-in** (Better Auth). Backend calls can also
  carry a short-lived **JWT** (httpOnly cookie issued after login via
  `POST /api/auth/token`, cleared on sign-out; the backend re-reads the
  user's role from MongoDB on every request). A Next.js **proxy**
  (`proxy.ts`) redirects anonymous visitors from `/cart`,
  `/dashboard/*` and `/menu/:id` to sign-in (with callback return);
  page guards and backend checks remain authoritative. Password policy on
  sign-up: minimum 6 characters with one uppercase and one lowercase letter
  (enforced in the form, the sign-up Server Action, and Better Auth length)
- Public sign-up offers **customer** and **vendor** only — admin accounts are
  created server-side (see setup guide), never via the form
- Role-based dashboards with server-side guards (`lib/dashboard-guard.ts`)
- Shared profile page with photo upload (ImgBB via backend) or image URL

### Customer dashboard

- Overview: total / pending / completed order counts + recent orders
- Order history with status filters, order details, cancel pending orders
- Saved delivery addresses (add/delete)

### Vendor dashboard

- Overview: product counts by approval status, incoming orders, revenue
- **Product management:** create/edit/delete pizzas (photo upload or URL,
  price, categories, veg, availability); new pizzas start as _pending_ and
  need admin approval; rejection reasons are shown; editing an approved
  pizza sends it back for review
- **Order fulfilment:** accept / reject / complete incoming orders
- Analytics derived from real orders (revenue, completion rate, best sellers)
- **Premium:** one-time Stripe Checkout payment with server-side
  verification, returning to dedicated private **payment success**
  (`/dashboard/vendor/premium/success`, verifies the session) and
  **payment cancel** (`/dashboard/vendor/premium/cancel`) pages

### Admin dashboard

- Platform overview: users, products, orders, completed revenue
- **Users:** search, filter by role, change roles (own role protected,
  last-admin demotion blocked)
- **Product approvals:** approve / reject with reason / delete
- **Orders:** search + status filter, full order details, admin cancel

---

## 🛠 Tech Stack

| Layer       | Technology                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------- |
| Framework   | Next.js 16.4.6 (App Router, Turbopack)                                                            |
| UI          | React 19.3.1, TypeScript 5                                                                        |
| Styling     | Tailwind CSS v4 (CSS-first), shadcn/ui `base-nova` on Base UI primitives                          |
| Auth        | Better Auth 1.7.30 (email/password + Google, MongoDB adapter)                                     |
| Database    | MongoDB Atlas — database `pizzaHub` (shared with backend, Better Auth collections only from here) |
| Icons       | lucide-react                                                                                      |
| Feedback    | Sonner toasts                                                                                     |
| Backend API | Express backend in `../B14-A9-Server` (`NEXT_PUBLIC_API_BASE_URL`)                                |

**Architecture rules of this codebase**

- Server Components first: **zero `"use client"` under `app/`** — interactivity
  lives in small client leaves under `components/`.
- No business APIs in Next.js: data comes from the Express backend
  (`lib/api-server.ts` on the server, forwarding session cookies;
  `lib/api.ts` `clientApi()` in the browser). The only Next.js API route is
  Better Auth itself (`/api/auth/[...all]`).
- `lib/auth.ts` is server-only — never import it from client code
  (type-only imports only, see `lib/auth-client.ts`).

---

## 📁 Project Structure

```
app/
  page.tsx                 Homepage (hero, featured, how-it-works, footer)
  menu/                    Public menu (search/filter/sort/pagination)
    [id]/                  Pizza detail (private — sign-in required)
  pizzas/[id]/             Legacy redirect → /menu/[id]
  cart/                    Cart + checkout
  (auth)/                  sign-in, sign-up, Server Actions
  api/auth/[...all]/       Better Auth handler (only API route)
  dashboard/
    customer/              overview, orders (+[id]), addresses
    vendor/                overview, products (new/[id]/edit), orders,
                           analytics, store, premium, settings
    admin/                 overview, users, products, orders (+[id]), settings
    profile/               shared profile + edit (all roles)
components/
  home/ cart/ products/ orders/ addresses/ admin/ vendor/ profile/
  dashboard/ layout/ auth/ ui/ (shadcn primitives)
lib/
  auth.ts (server-only) · auth-client.ts · api.ts · api-server.ts
  dashboard-guard.ts · dashboard-roles.ts · nav-links.ts · safe-callback.ts
hooks/                     use-mobile
```

---

## 🚀 Setup Guide

### Prerequisites

- **Node.js 20+** and npm
- **MongoDB Atlas** cluster (database `pizzaHub`) — or reuse the existing one
- The **backend running** (`../B14-A9-Server`, port 5000) — see its README
- Google OAuth credentials (optional; only needed for "Sign in with Google")

> Windows: PowerShell blocks `npm.ps1` on many machines — use `npm.cmd` /
> `npx.cmd` everywhere below.

### 1. Clone both repos side by side

```powershell
git clone https://github.com/Maha-bub/B14-A9-Client.git
git clone https://github.com/Maha-bub/B14-A9-Server.git
```

### 2. Start the backend first

```powershell
cd B14-A9-Server
npm.cmd install
Copy-Item .env.example .env   # then fill in real values (see backend README)
node index.js                 # http://localhost:5000
```

### 3. Configure the frontend environment

```powershell
cd ../B14-A9-Client
Copy-Item .env.example .env   # then fill in real values
npm.cmd install
```

| Variable                                                  | Required         | Description                                                                                                          |
| --------------------------------------------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| `MONGODB_CLIENT_URI`                                      | ✅               | Atlas connection string (Better Auth database `pizzaHub`)                                                            |
| `BETTER_AUTH_SECRET`                                      | ✅               | Must **match the backend's** `BETTER_AUTH_SECRET` (consumed by Better Auth internally — don't delete it as "unused") |
| `BETTER_AUTH_BASE_URL`                                    | ✅               | e.g. `http://localhost:3000`                                                                                         |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`               | for Google login | OAuth client; redirect URI `http://localhost:3000/api/auth/callback/google`                                          |
| `NEXT_PUBLIC_API_BASE_URL`                                | ✅               | Backend base URL, default `https://b14-a9-server-eta.vercel.app` (local dev: set env to `http://localhost:5000`)     |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY` | —                | Currently unused by the frontend (Premium is backend-driven); present for future use                                 |

### 4. Create the first admin account

Public registration cannot create admins. From the **server** repo:

```powershell
cd ../B14-A9-Server
$env:ADMIN_EMAIL = "you@example.com"
$env:ADMIN_PASSWORD = "<strong-password>"
node scripts/create-admin.mjs
```

### 5. Run the frontend

```powershell
cd ../B14-A9-Client
npm.cmd run dev               # http://localhost:3000
```

### 6. First end-to-end walkthrough

1. Sign up as a **vendor** → Dashboard → Products → **Add pizza** (upload a
   photo or paste an image URL) → it appears as _Pending_.
2. Sign in as **admin** → Products → approve it.
3. It now shows on `/menu` and the homepage featured section.
4. Sign up/in as a **customer** → add to cart → checkout (cash on delivery).
5. Vendor sees it under **Orders** → Accept → Complete.
6. Customer tracks status under **My orders**; admin sees everything under
   the admin dashboard.

---

## 📜 Available Scripts

| Command                            | Description                                                                                    |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `npm.cmd run dev`                  | Dev server (Turbopack) on :3000                                                                |
| `npm.cmd run build`                | Production build                                                                               |
| `npm.cmd run start`                | Start production server                                                                        |
| `npm.cmd run lint`                 | ESLint (flat config)                                                                           |
| `npm.cmd run typecheck`            | `tsc --noEmit`                                                                                 |
| `npx.cmd prettier --write <files>` | Format **touched files only** (avoid the global `format` script — it rewrites unrelated files) |

There is no automated test suite. Verify changes with
**prettier → lint → typecheck → build**, plus runtime smoke checks against
`localhost:3000` using throwaway accounts.

---

## 🔑 Roles & Access at a Glance

| Capability               |      Customer      | Vendor |   Admin    |
| ------------------------ | :----------------: | :----: | :--------: |
| Browse / order pizzas    |         ✅         | (view) |   (view)   |
| Manage own products      |         —          |   ✅   |  ✅ (all)  |
| Approve products         |         —          |   —    |     ✅     |
| Accept / complete orders | cancel own pending | ✅ own | cancel any |
| Manage users / roles     |         —          |   —    |     ✅     |
| Vendor Premium (Stripe)  |         —          |   ✅   |     —      |

All authorization is enforced by the **backend** — hiding UI is never the
only protection.

---

## 🌍 Deployment Notes

- Set `BETTER_AUTH_BASE_URL` to the deployed origin and
  `NEXT_PUBLIC_API_BASE_URL` to the deployed backend URL — production:
  `https://b14-a9-server-eta.vercel.app` (must be reachable
  from both server components and browsers, with credentials/CORS allowed —
  see backend `FRONTEND_URL`).
- Better Auth cookies default to `SameSite=Lax`; cross-site production
  deployments need cookie/baseURL review in `lib/auth.ts`.
- Run `npm.cmd run build && npm.cmd run start` (or your platform's Next.js
  preset). All routes are server-rendered on demand (session-aware).

## 🧩 Troubleshooting

- **`npm.ps1` cannot be loaded** → use `npm.cmd` / `npx.cmd`.
- **Port 3000 already in use** → a dev server is probably already running;
  stop it or use another port (and update `BETTER_AUTH_BASE_URL`).
- **Menu is empty** → no approved products yet: add one as vendor and
  approve it as admin (homepage falls back to sample pizzas meanwhile).
- **Image upload fails with "not configured"** → set `IMGBB_API_KEY` in the
  backend `.env` and restart the backend; pasting an image URL always works.
- **Blank tabs after a build while dev is running** → hard-reload; if it
  persists, restart dev and delete `.next/dev`.

## 📄 License

Private project — all rights reserved.
