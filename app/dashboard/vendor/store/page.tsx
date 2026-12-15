import Link from "next/link"
import { CheckCircle2, Crown, Pencil } from "lucide-react"

import { UserAvatar } from "@/components/layout/user-avatar"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatDate, type CurrentUser, type Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function VendorStorePage() {
  const user = await requireDashboardRole("vendor")

  const [me, products] = await Promise.all([
    serverGet<CurrentUser>("/api/auth/me"),
    serverGet<Product[]>("/api/products/mine?limit=1"),
  ])

  const isPremium = me?.success ? me.data?.isPremium === true : false
  const sessionUser = {
    name: user.name,
    email: user.email,
    image: user.image ?? null,
    role: user.role ?? "vendor",
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">My store</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Your PizzaHub vendor identity. Customers see your name on every pizza
        you publish.
      </p>

      <section
        aria-label="Store information"
        className="mt-8 rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-4">
          <UserAvatar user={sessionUser} size="lg" />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-semibold">{user.name}</h2>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4572E]/10 px-2.5 py-1 text-xs font-semibold text-[#E4572E]">
                Vendor
              </span>
              {isPremium ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-600/10 px-2.5 py-1 text-xs font-semibold text-green-700 dark:text-green-500">
                  <CheckCircle2 className="size-3.5" aria-hidden />
                  Premium active
                </span>
              ) : (
                <Link
                  href="/dashboard/vendor/premium"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-600/10 px-2.5 py-1 text-xs font-semibold text-amber-700 hover:underline dark:text-amber-400"
                >
                  <Crown className="size-3.5" aria-hidden />
                  Standard account — view Premium
                </Link>
              )}
            </div>
          </div>
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-5 border-t pt-7 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Total products</dt>
            <dd className="mt-0.5 font-medium">{products?.meta?.total ?? 0}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Vendor since</dt>
            <dd className="mt-0.5 font-medium">{formatDate(user.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Email verified</dt>
            <dd className="mt-0.5 font-medium">
              {user.emailVerified ? "Yes" : "No"}
            </dd>
          </div>
          {isPremium && me?.data?.premiumSince && (
            <div>
              <dt className="text-muted-foreground">Premium since</dt>
              <dd className="mt-0.5 font-medium">
                {formatDate(me.data.premiumSince)}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-8 border-t pt-6">
          <Link
            href="/dashboard/profile/edit"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
            )}
          >
            <Pencil aria-hidden />
            Edit store profile
          </Link>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Your store name and photo come from your PizzaHub profile.
          </p>
        </div>
      </section>
    </div>
  )
}
