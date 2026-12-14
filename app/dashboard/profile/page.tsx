import Link from "next/link"
import { BadgeCheck, Pencil } from "lucide-react"

import { RouteToast } from "@/components/auth/route-toast"
import { getRoleMeta, type SessionUser } from "@/components/layout/session-user"
import { UserAvatar } from "@/components/layout/user-avatar"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { requireSessionUser } from "@/lib/dashboard-guard"

function formatDate(value: Date | string | null | undefined) {
  if (!value) {
    return "—"
  }
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
    new Date(value)
  )
}

export default async function ProfilePage() {
  const sessionUser = await requireSessionUser("/dashboard/profile")

  const user: SessionUser = {
    name: sessionUser.name,
    email: sessionUser.email,
    image: sessionUser.image ?? null,
    role: sessionUser.role ?? "customer",
  }

  const role = getRoleMeta(user.role)
  const RoleIcon = role.icon

  const details: { label: string; value: string; mono?: boolean }[] = [
    { label: "Full name", value: user.name },
    { label: "Email address", value: user.email },
    { label: "Role", value: role.label },
    {
      label: "Member since",
      value: formatDate(sessionUser.createdAt),
    },
    {
      label: "Last updated",
      value: formatDate(sessionUser.updatedAt),
    },
    { label: "User ID", value: sessionUser.id, mono: true },
  ]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <RouteToast />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Profile
          </h1>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
            Your PizzaHub account information, based on your signed-in session.
          </p>
        </div>
        <Link
          href="/dashboard/profile/edit"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-10 bg-[#E4572E] px-4 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          <Pencil aria-hidden />
          Edit profile info
        </Link>
      </div>

      <section
        aria-label="Profile information"
        className="mt-8 rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-4">
          <UserAvatar user={user} size="lg" />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-semibold tracking-tight">
              {user.name}
            </h2>
            <p className="truncate text-sm text-muted-foreground">
              {user.email}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4572E]/10 px-2.5 py-1 text-xs font-semibold text-[#E4572E]">
                <RoleIcon className="size-3.5" aria-hidden />
                {role.label}
              </span>
              {sessionUser.emailVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-600/10 px-2.5 py-1 text-xs font-semibold text-green-700 dark:text-green-500">
                  <BadgeCheck className="size-3.5" aria-hidden />
                  Email verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  Email not verified
                </span>
              )}
            </div>
          </div>
        </div>

        <dl className="mt-8 grid gap-x-8 gap-y-5 border-t pt-7 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-xs font-medium text-muted-foreground">
                {item.label}
              </dt>
              <dd
                className={cn(
                  "mt-1 truncate text-sm font-medium",
                  item.mono && "font-mono text-xs"
                )}
                title={item.value}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
