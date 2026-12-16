"use client"

import * as React from "react"

import { clientApi } from "@/lib/api"
import { issueFrontendTokenAction } from "@/lib/auth-token-actions"

/**
 * Obtains a backend JWT for the signed-in user once per browser session:
 * 1) direct browser call — backend sets its httpOnly cookie, and
 * 2) server action — mirrors the JWT as an httpOnly cookie on THIS domain
 *    so proxy.ts can gate private routes.
 * Mounted in the dashboard layout so every login path (email or Google)
 * is covered.
 */
export function TokenBootstrap() {
  React.useEffect(() => {
    if (window.sessionStorage.getItem("ph-jwt-requested") === "1") {
      return
    }
    window.sessionStorage.setItem("ph-jwt-requested", "1")

    void issueFrontendTokenAction()
      .then((ok) => {
        if (!ok) {
          window.sessionStorage.removeItem("ph-jwt-requested")
        }
      })
      .catch(() => {
        window.sessionStorage.removeItem("ph-jwt-requested")
      })

    void clientApi("/api/auth/token", {
      method: "POST",
      body: JSON.stringify({}),
    }).catch(() => undefined)
  }, [])

  return null
}
