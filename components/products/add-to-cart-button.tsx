"use client"

import { Plus } from "lucide-react"
import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-provider"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type AddToCartButtonProps = {
  productId: string
  name: string
  image: string
  price: number
  className?: string
  label?: string
}

export function AddToCartButton({
  productId,
  name,
  image,
  price,
  className,
  label = "Add",
}: AddToCartButtonProps) {
  const { addItem } = useCart()

  return (
    <Button
      type="button"
      size="sm"
      onClick={() => {
        addItem({ productId, name, image, price })
        toast.success("Added to cart", { description: name })
      }}
      className={cn(
        "rounded-full bg-[#E4572E] px-3.5 text-white hover:bg-[#C94A26] dark:bg-[#E4572E] dark:hover:bg-[#C94A26]",
        className
      )}
    >
      <Plus aria-hidden />
      {label}
    </Button>
  )
}
