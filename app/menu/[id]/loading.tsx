import { Skeleton } from "@/components/ui/skeleton"

export default function PizzaDetailLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14"
      aria-busy="true"
      aria-label="Loading pizza details"
    >
      <span className="sr-only" role="status">
        Loading pizza details…
      </span>
      <Skeleton className="h-5 w-36" />
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Skeleton className="aspect-[4/3] w-full rounded-3xl lg:aspect-auto lg:h-full lg:min-h-96" />
        <div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>
          <Skeleton className="mt-5 h-10 w-3/4" />
          <Skeleton className="mt-4 h-5 w-48" />
          <Skeleton className="mt-5 h-5 w-64" />
          <div className="mt-5 space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="mt-6 flex items-center gap-4 border-t pt-6">
            <Skeleton className="h-9 w-28" />
            <Skeleton className="h-11 w-36 rounded-full" />
            <Skeleton className="h-11 w-28 rounded-full" />
          </div>
        </div>
      </div>
    </main>
  )
}
