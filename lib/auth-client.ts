import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"
import type { auth } from "./auth"

// In the browser, always talk to the current origin. A server env var like
// BETTER_AUTH_BASE_URL is undefined in client bundles (only NEXT_PUBLIC_*
// vars are inlined), so the previous localhost fallback broke deployed
// sign-out. On the server (SSR), keep the env-based fallback.
const clientBaseURL =
  typeof window !== "undefined"
    ? window.location.origin
    : process.env.BETTER_AUTH_BASE_URL || "http://localhost:3000"

export const authClient = createAuthClient({
  baseURL: clientBaseURL,
  plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, useSession } = authClient
