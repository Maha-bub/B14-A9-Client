import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      <span className="sr-only" role="status">
        Loading dashboard data…
      </span>
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-3 h-10 w-72" />
      <Skeleton className="mt-3 h-5 w-full max-w-lg" />

      {/* Stat cards placeholder */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl p-5 ring-1 ring-foreground/10 sm:p-6"
          >
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-9 w-20" />
            <Skeleton className="mt-2 h-4 w-32" />
          </div>
        ))}
      </div>

      {/* List placeholder */}
      <div className="mt-10 space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-2xl p-5 ring-1 ring-foreground/10"
          >
            <Skeleton className="size-14 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
