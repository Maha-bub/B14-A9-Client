import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { ProductForm } from "@/components/products/product-form"
import { requireDashboardRole } from "@/lib/dashboard-guard"
import type { Product } from "@/lib/api"
import { serverGet } from "@/lib/api-server"

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await requireDashboardRole("vendor")
  const { id } = await params

  const result = await serverGet<Product>(`/api/products/${id}`)
  if (!result) {
    throw new Error("PizzaHub server is unreachable")
  }
  if (!result.success || !result.data) {
    notFound()
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Link
        href="/dashboard/vendor/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to my products
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Edit pizza</h1>
      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
        Editing menu details of an approved pizza sends it back for admin review
        before the changes go public.
      </p>
      <div className="mt-8">
        <ProductForm mode="edit" product={result.data} />
      </div>
    </div>
  )
}
