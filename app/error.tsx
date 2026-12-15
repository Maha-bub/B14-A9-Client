"use client"

import * as React from "react"
import Link from "next/link"
import { Home, RotateCcw, TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <span className="flex size-16 items-center justify-center rounded-full bg-red-600/10 text-red-600 dark:text-red-400">
        <TriangleAlert className="size-8" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        Something went wrong
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
        We couldn&apos;t load this page — the PizzaHub server may be unreachable
        right now. Please try again in a moment.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button
          type="button"
          size="lg"
          onClick={() => reset()}
          className="bg-[#E4572E] text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
        >
          <RotateCcw aria-hidden />
          Try again
        </Button>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          <Home aria-hidden />
          Go home
        </Link>
      </div>
    </main>
  )
}
