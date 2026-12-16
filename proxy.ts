import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * Route protection (Next.js proxy, formerly middleware).
 *
 * Private routes require a session: visitors without a Better Auth session
 * cookie or the mirrored JWT cookie are redirected to sign-in with a
 * callback back to the requested page. This is a fast presence gate only —
 * page-level guards still verify the real session server-side, and every
 * backend API verifies session/JWT + role again.
 */
const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
] as const

const JWT_COOKIE_NAME = "ph-access-token"

export function proxy(request: NextRequest) {
  const hasSessionCookie = SESSION_COOKIE_NAMES.some((name) =>
    request.cookies.has(name)
  )
  const hasJwtCookie = request.cookies.has(JWT_COOKIE_NAME)

  if (hasSessionCookie || hasJwtCookie) {
    return NextResponse.next()
  }

  const signInUrl = new URL("/sign-in", request.url)
  signInUrl.searchParams.set(
    "callbackURL",
    `${request.nextUrl.pathname}${request.nextUrl.search}`
  )
  return NextResponse.redirect(signInUrl)
}

export const config = {
  matcher: ["/cart", "/dashboard/:path*", "/menu/:id"],
}
