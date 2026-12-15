"use client"

import Link from "next/link"
import { ShoppingBasket } from "lucide-react"

import { useCart } from "@/components/cart/cart-provider"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function CartLink() {
  const { count } = useCart()

  return (
    <Link
      href="/cart"
      aria-label={count > 0 ? `Cart, ${count} items` : "Cart"}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "relative"
      )}
    >
      <ShoppingBasket aria-hidden />
      {count > 0 && (
        <span className="absolute top-0.5 right-0.5 flex min-w-4 items-center justify-center rounded-full bg-[#E4572E] px-1 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  )
}
