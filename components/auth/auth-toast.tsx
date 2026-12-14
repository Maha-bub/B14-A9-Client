"use client"

import * as React from "react"
import { toast } from "sonner"

type AuthToastProps = {
  type: "success" | "error"
  title: string
  description?: string
}

export function AuthToast({ type, title, description }: AuthToastProps) {
  React.useEffect(() => {
    if (type === "error") {
      toast.error(title, { description })
    } else {
      toast.success(title, { description })
    }

    const params = new URLSearchParams(window.location.search)
    if (params.has("error")) {
      params.delete("error")
      const query = params.toString()
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}`
      )
    }
  }, [type, title, description])

  return null
}
