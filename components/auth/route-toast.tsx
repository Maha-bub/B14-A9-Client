"use client"

import * as React from "react"
import { toast } from "sonner"

const toastMessages = {
  "signed-in": {
    title: "Welcome back",
    description: "Signed in successfully",
  },
  registered: {
    title: "Account created",
    description: "Welcome to PizzaHub",
  },
  "profile-updated": {
    title: "Profile updated",
    description: "Your profile information has been saved",
  },
  "order-placed": {
    title: "Order placed",
    description: "The vendor has received your order",
  },
  "premium-activated": {
    title: "Vendor Premium activated",
    description: "Your store now has Premium status",
  },
} as const

type ToastKey = keyof typeof toastMessages

export function RouteToast() {
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const key = params.get("toast") as ToastKey | null

    if (key && key in toastMessages) {
      const message = toastMessages[key]
      toast.success(message.title, { description: message.description })
      params.delete("toast")
      const query = params.toString()
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}`
      )
    }
  }, [])

  return null
}
