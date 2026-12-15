"use client"

import * as React from "react"

import { clientApi } from "@/lib/api"

/**
 * Obtains a backend JWT for the signed-in user once per browser session.
 * The backend sets it as an httpOnly cookie (JS cannot read it), and
 * subsequent API calls authenticate with it automatically. Mounted in the
 * dashboard layout so every login path (email or Google) is covered.
 */
export function TokenBootstrap() {
  React.useEffect(() => {
    if (window.sessionStorage.getItem("ph-jwt-requested") === "1") {
      return
    }
    window.sessionStorage.setItem("ph-jwt-requested", "1")

    void clientApi("/api/auth/token", {
      method: "POST",
      body: JSON.stringify({}),
    })
      .then(({ body }) => {
        if (!body.success) {
          window.sessionStorage.removeItem("ph-jwt-requested")
        }
      })
      .catch(() => {
        window.sessionStorage.removeItem("ph-jwt-requested")
      })
  }, [])

  return null
}
