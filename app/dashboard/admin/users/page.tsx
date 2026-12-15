import Link from "next/link"
import { ArrowLeft, ArrowRight, BadgeCheck, Search } from "lucide-react"

import { UserRoleControl } from "@/components/admin/user-role-control"
import { UserAvatar } from "@/components/layout/user-avatar"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import { formatDate, type AdminUser } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

const ROLE_FILTERS = [
  { value: "", label: "All roles" },
  { value: "customer", label: "Customers" },
  { value: "vendor", label: "Vendors" },
  { value: "admin", label: "Admins" },
] as const

function roleBadgeClass(role: string): string {
  switch (role) {
    case "admin":
      return "bg-red-600/10 text-red-700 dark:text-red-400"
    case "vendor":
      return "bg-sky-600/10 text-sky-700 dark:text-sky-400"
    default:
      return "bg-green-600/10 text-green-700 dark:text-green-400"
  }
}

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{
    role?: string | string[]
    search?: string | string[]
    page?: string | string[]
  }>
}) {
  const currentUser = await requireDashboardRole("admin")
  const params = await searchParams
  const role = typeof params.role === "string" ? params.role : ""
  const search = typeof params.search === "string" ? params.search : ""
  const page = Math.max(
    1,
    Number(typeof params.page === "string" ? params.page : "") || 1
  )

  const query = new URLSearchParams({ page: String(page), limit: "10" })
  if (role) query.set("role", role)
  if (search) query.set("search", search)

  const result = await serverGet<AdminUser[]>(`/api/admin/users?${query}`)
  const users = result?.success ? (result.data ?? []) : []
  const meta = result?.meta

  function filterHref(value: string): string {
    const next = new URLSearchParams()
    if (value) next.set("role", value)
    if (search) next.set("search", search)
    const qs = next.toString()
    return qs ? `/dashboard/admin/users?${qs}` : "/dashboard/admin/users"
  }

  function pageHref(target: number): string {
    const next = new URLSearchParams(query)
    next.set("page", String(target))
    return `/dashboard/admin/users?${next}`
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Users</h1>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">
        All PizzaHub accounts. You can search, filter by role and change a
        user&apos;s role — your own role is protected.
      </p>

      <form
        method="get"
        action="/dashboard/admin/users"
        className="mt-8 flex flex-wrap items-end gap-3 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-foreground/10 sm:p-5"
      >
        <div className="relative min-w-56 flex-1 space-y-2">
          <Label htmlFor="user-search">Search name or email</Label>
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="user-search"
              name="search"
              type="search"
              defaultValue={search}
              placeholder="Search users…"
              className="h-10 pl-9"
            />
          </div>
        </div>
        {role && <input type="hidden" name="role" value={role} />}
        <button
          type="submit"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          Search
        </button>
      </form>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter users by role"
      >
        {ROLE_FILTERS.map((filter) => {
          const active = role === filter.value
          return (
            <Link
              key={filter.value}
              href={filterHref(filter.value)}
              aria-current={active ? "true" : undefined}
              className={cn(
                buttonVariants({
                  size: "sm",
                  variant: active ? "default" : "outline",
                }),
                "rounded-full",
                active &&
                  "bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
              )}
            >
              {filter.label}
            </Link>
          )
        })}
      </div>

      {users.length > 0 ? (
        <>
          <ul className="mt-6 space-y-4">
            {users.map((user) => {
              const isSelf = String(user._id) === String(currentUser.id)
              return (
                <li
                  key={user._id}
                  className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-foreground/10"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <UserAvatar
                      user={{
                        name: user.name,
                        email: user.email,
                        image: user.image,
                        role: user.role,
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2 font-semibold">
                        {user.name}
                        {user.emailVerified && (
                          <BadgeCheck
                            className="size-4 text-green-600"
                            aria-label="Email verified"
                          />
                        )}
                        {user.isPremium === true && (
                          <span className="rounded-full bg-amber-600/10 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                            Premium
                          </span>
                        )}
                      </p>
                      <p className="truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Member since {formatDate(user.createdAt)}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold capitalize",
                        roleBadgeClass(user.role)
                      )}
                    >
                      {user.role}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                    <p className="text-xs text-muted-foreground">
                      Registered as: {user.requestedRole ?? user.role}
                      {isSelf ? " · this is your account" : ""}
                    </p>
                    <UserRoleControl
                      userId={user._id}
                      currentRole={user.role}
                      isSelf={isSelf}
                    />
                  </div>
                </li>
              )
            })}
          </ul>

          {meta && meta.totalPages > 1 && (
            <nav
              aria-label="User pages"
              className="mt-8 flex items-center justify-between gap-3"
            >
              {page > 1 ? (
                <Link
                  href={pageHref(page - 1)}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  <ArrowLeft aria-hidden />
                  Previous
                </Link>
              ) : (
                <span />
              )}
              <span className="text-sm text-muted-foreground">
                Page {meta.page} of {meta.totalPages} · {meta.total} users
              </span>
              {page < meta.totalPages ? (
                <Link
                  href={pageHref(page + 1)}
                  className={cn(buttonVariants({ variant: "outline" }))}
                >
                  Next
                  <ArrowRight aria-hidden />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      ) : (
        <div className="mt-6 rounded-2xl bg-muted/50 px-5 py-12 text-center">
          <h2 className="font-semibold">No users match</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Try a different search or role filter.
          </p>
        </div>
      )}
    </div>
  )
}
