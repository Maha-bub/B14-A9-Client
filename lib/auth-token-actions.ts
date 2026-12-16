"use server"

import { cookies, headers } from "next/headers"

import { API_BASE_URL } from "@/lib/api"

const JWT_COOKIE_NAME = "ph-access-token"

type TokenResponse = {
  success: boolean
  data?: { token: string; expiresIn?: string }
}

function expiresInSeconds(value: string | undefined): number {
  const match = /^(\d+)([smhd])$/.exec(value ?? "")
  if (!match) {
    return 3600
  }
  const multipliers: Record<string, number> = {
    s: 1,
    m: 60,
    h: 3600,
    d: 86400,
  }
  return Number(match[1]) * multipliers[match[2]]
}

/**
 * Exchanges the current Better Auth session for a backend JWT (server-side,
 * forwarding the session cookie) and mirrors it as an httpOnly cookie on
 * THIS (frontend) domain, where proxy.ts can see it. The backend-domain
 * cookie from the direct browser call is host-scoped to the backend and
 * cannot be read here. Returns false when not signed in / token fails.
 */
export async function issueFrontendTokenAction(): Promise<boolean> {
  try {
    const incoming = await headers()
    const cookie = incoming.get("cookie")
    const origin = incoming.get("origin")

    const response = await fetch(`${API_BASE_URL}/api/auth/token`, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(cookie ? { cookie } : {}),
        ...(origin ? { origin } : {}),
      },
      body: JSON.stringify({}),
    })
    if (!response.ok) {
      return false
    }

    const body = (await response
      .json()
      .catch(() => null)) as TokenResponse | null
    const token = body?.data?.token
    if (!body?.success || !token) {
      return false
    }

    const jar = await cookies()
    jar.set(JWT_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: expiresInSeconds(body.data?.expiresIn),
    })
    return true
  } catch {
    return false
  }
}

/** Removes the mirrored JWT cookie (called on sign-out). */
export async function clearFrontendTokenAction(): Promise<void> {
  const jar = await cookies()
  jar.delete(JWT_COOKIE_NAME)
}
