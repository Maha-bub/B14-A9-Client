import { Skeleton } from "@/components/ui/skeleton"

export default function MenuLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14"
      aria-busy="true"
      aria-label="Loading menu"
    >
      <span className="sr-only" role="status">
        Loading pizzas…
      </span>
      <Skeleton className="h-4 w-24" />
      <Skeleton className="mt-3 h-10 w-64" />
      <Skeleton className="mt-3 h-5 w-full max-w-md" />

      {/* Filter bar placeholder */}
      <div className="mt-8 grid gap-4 rounded-2xl p-4 ring-1 ring-foreground/10 sm:p-5 lg:grid-cols-[1.3fr_1fr_1fr_1fr_auto_auto]">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl ring-1 ring-foreground/10"
          >
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
