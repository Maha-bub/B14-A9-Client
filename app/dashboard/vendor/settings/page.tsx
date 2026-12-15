import Link from "next/link"
import { ArrowRight, Crown, Pencil, Store } from "lucide-react"

import { UserAvatar } from "@/components/layout/user-avatar"
import { getRoleMeta } from "@/components/layout/session-user"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatDate, type CurrentUser } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function VendorSettingsPage() {
  const user = await requireDashboardRole("vendor")
  const me = await serverGet<CurrentUser>("/api/auth/me")
  const isPremium = me?.success ? me.data?.isPremium === true : false
  const role = getRoleMeta(user.role)

  const sessionUser = {
    name: user.name,
    email: user.email,
    image: user.image ?? null,
    role: user.role ?? "vendor",
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Your vendor account settings. Storefront details live in your profile,
        which customers see next to your pizzas.
      </p>

      <section
        aria-label="Account summary"
        className="mt-8 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-4">
          <UserAvatar user={sessionUser} size="lg" />
          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {role.label} account · member since {formatDate(user.createdAt)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 border-t pt-6 sm:grid-cols-2">
          <Link
            href="/dashboard/profile/edit"
            className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3.5 font-medium transition-colors hover:bg-muted"
          >
            <span className="flex items-center gap-2">
              <Pencil className="size-4 text-[#E4572E]" aria-hidden />
              Edit profile &amp; photo
            </span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/dashboard/vendor/store"
            className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3.5 font-medium transition-colors hover:bg-muted"
          >
            <span className="flex items-center gap-2">
              <Store className="size-4 text-[#E4572E]" aria-hidden />
              View store summary
            </span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href="/dashboard/vendor/premium"
            className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-4 py-3.5 font-medium transition-colors hover:bg-muted sm:col-span-2"
          >
            <span className="flex items-center gap-2">
              <Crown className="size-4 text-[#E4572E]" aria-hidden />
              Vendor Premium — {isPremium ? "active" : "not activated"}
            </span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Email and role are managed by PizzaHub and cannot be changed here.
          Orders are paid cash on delivery; Premium is the only online payment
          on PizzaHub today.
        </p>

        <Link
          href="/dashboard/profile"
          className={cn(buttonVariants({ variant: "outline" }), "mt-4")}
        >
          View full profile
        </Link>
      </section>
    </div>
  )
}
