import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { ProductForm } from "@/components/products/product-form"
import { requireDashboardRole } from "@/lib/dashboard-guard"

export default async function NewProductPage() {
  await requireDashboardRole("vendor")

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/dashboard/vendor/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to my products
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        Add a pizza
      </h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        New pizzas start as pending and appear on the public menu once an admin
        approves them.
      </p>
      <div className="mt-8">
        <ProductForm mode="create" />
      </div>
    </div>
  )
}
