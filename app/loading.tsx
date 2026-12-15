import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading page">
      <span className="sr-only" role="status">
        Loading…
      </span>
      {/* Hero placeholder */}
      <div className="bg-[#211510] px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto w-full max-w-7xl">
          <Skeleton className="h-6 w-52 bg-white/15" />
          <Skeleton className="mt-6 h-12 w-full max-w-xl bg-white/15 sm:h-16" />
          <Skeleton className="mt-4 h-12 w-full max-w-lg bg-white/15 sm:h-16" />
          <Skeleton className="mt-8 h-11 w-44 bg-white/15" />
        </div>
      </div>
      {/* Featured cards placeholder */}
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="mt-3 h-5 w-full max-w-md" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl ring-1 ring-foreground/10"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
