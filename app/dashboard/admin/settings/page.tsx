import Link from "next/link"
import { ArrowRight, Pencil } from "lucide-react"

import { UserAvatar } from "@/components/layout/user-avatar"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatDate, type PlatformStats } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function AdminSettingsPage() {
  const user = await requireDashboardRole("admin")
  const stats = await serverGet<PlatformStats>("/api/admin/stats")
  const data = stats?.success ? stats.data : null

  const sessionUser = {
    name: user.name,
    email: user.email,
    image: user.image ?? null,
    role: user.role ?? "admin",
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Your admin account and a live summary of marketplace configuration.
        Platform-wide settings are managed through code and environment — this
        page reflects current state.
      </p>

      <section
        aria-label="Admin account"
        className="mt-8 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-4">
          <UserAvatar user={sessionUser} size="lg" />
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="mt-1 inline-flex rounded-full bg-red-600/10 px-2.5 py-1 text-xs font-semibold text-red-700 dark:text-red-400">
              Admin
            </p>
          </div>
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-5 border-t pt-7 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Admin since</dt>
            <dd className="mt-0.5 font-medium">{formatDate(user.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Email verified</dt>
            <dd className="mt-0.5 font-medium">
              {user.emailVerified ? "Yes" : "No"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Total users</dt>
            <dd className="mt-0.5 font-medium">{data?.users.total ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">
              Products awaiting approval
            </dt>
            <dd className="mt-0.5 font-medium">
              {data?.products.pending ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">
              Orders today (total placed)
            </dt>
            <dd className="mt-0.5 font-medium">{data?.orders.total ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Payment model</dt>
            <dd className="mt-0.5 font-medium">
              Cash on delivery · Vendor Premium via Stripe
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
          <Link
            href="/dashboard/profile/edit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            <Pencil aria-hidden />
            Edit profile
          </Link>
          <Link
            href="/dashboard/admin/users"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-6"
            )}
          >
            Manage users
            <ArrowRight aria-hidden />
          </Link>
          <Link
            href="/dashboard/admin/products?status=pending"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 px-6"
            )}
          >
            Approval queue
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  )
}
