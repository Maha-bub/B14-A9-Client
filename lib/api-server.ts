import { headers } from "next/headers"

import { API_BASE_URL, type ApiResponse } from "@/lib/api"

/**
 * Server-side call to the Express backend. Forwards the visitor's cookies
 * so protected endpoints see the same better-auth session.
 * Returns null when the backend is unreachable or returns non-JSON.
 */
export async function serverApi<T>(
  path: string,
  init: RequestInit = {}
): Promise<{ status: number; body: ApiResponse<T> } | null> {
  const requestHeaders = await headers()
  const cookie = requestHeaders.get("cookie")

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(cookie ? { cookie } : {}),
        ...(init.headers ?? {}),
      },
    })
    const body = (await response
      .json()
      .catch(() => null)) as ApiResponse<T> | null
    if (!body) {
      return null
    }
    return { status: response.status, body }
  } catch {
    return null
  }
}

export async function serverGet<T>(
  path: string
): Promise<ApiResponse<T> | null> {
  const result = await serverApi<T>(path)
  return result?.body ?? null
}
