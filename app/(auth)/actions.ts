"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { getAuth } from "@/lib/auth"
import { getSafeCallbackUrl } from "@/lib/safe-callback"

// Public sign-up never creates admins; anything else falls back to customer.
const roles = ["customer", "vendor"] as const
type Role = (typeof roles)[number]

function toRecord(formData: FormData) {
  return Object.fromEntries(formData.entries()) as Record<string, string>
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object") {
    const record = error as {
      message?: unknown
      body?: { message?: unknown }
    }
    if (typeof record.body?.message === "string") {
      return record.body.message
    }
    if (typeof record.message === "string" && record.message) {
      return record.message
    }
  }
  return fallback
}

export async function signUpAction(formData: FormData) {
  const data = toRecord(formData)

  if (data.terms !== "on") {
    redirect(
      `/sign-up?error=${encodeURIComponent(
        "Please accept the terms and privacy policy."
      )}`
    )
  }

  const requestedRole = roles.includes(data.requestedRole as Role)
    ? (data.requestedRole as Role)
    : "customer"

  // Password policy: at least 6 characters, with at least one uppercase
  // and one lowercase letter. (Length is also enforced by Better Auth
  // via minPasswordLength; complexity is enforced here for all UI flows.)
  const password = data.password ?? ""
  if (
    password.length < 6 ||
    !/[a-z]/.test(password) ||
    !/[A-Z]/.test(password)
  ) {
    redirect(
      `/sign-up?error=${encodeURIComponent(
        "Password must be at least 6 characters and include at least one uppercase and one lowercase letter."
      )}`
    )
  }

  try {
    await getAuth().api.signUpEmail({
      body: {
        name: data.name ?? "",
        email: data.email ?? "",
        password,
        requestedRole,
      },
      headers: await headers(),
    })
  } catch (error) {
    redirect(
      `/sign-up?error=${encodeURIComponent(
        getErrorMessage(error, "Sign-up failed. Please try again.")
      )}`
    )
  }

  redirect("/dashboard?toast=registered")
}

function withToastParam(callback: string, key: string) {
  const url = new URL(callback, "http://localhost:3000")
  if (url.pathname !== "/" && url.pathname !== "/dashboard") {
    return callback
  }
  url.searchParams.set("toast", key)
  return `${url.pathname}${url.search}`
}

export async function googleSignInAction(formData: FormData) {
  const data = toRecord(formData)
  const safeCallback = getSafeCallbackUrl(data.callbackURL)
  const callbackURL = safeCallback === "/" ? "/dashboard" : safeCallback
  const returnPath = data.returnPath === "/sign-up" ? "/sign-up" : "/sign-in"

  let googleUrl: string | undefined

  try {
    const result = await getAuth().api.signInSocial({
      body: {
        provider: "google",
        callbackURL: withToastParam(callbackURL, "signed-in"),
        newUserCallbackURL: withToastParam(callbackURL, "registered"),
        errorCallbackURL: `${returnPath}?error=${encodeURIComponent(
          "Google sign-in failed. Please try again."
        )}`,
      },
      headers: await headers(),
    })
    googleUrl = result.url
  } catch (error) {
    redirect(
      `${returnPath}?error=${encodeURIComponent(
        getErrorMessage(error, "Google sign-in failed. Please try again.")
      )}`
    )
  }

  if (!googleUrl) {
    redirect(
      `${returnPath}?error=${encodeURIComponent(
        "Google sign-in failed. Please try again."
      )}`
    )
  }

  redirect(googleUrl)
}

export async function signInAction(formData: FormData) {
  const data = toRecord(formData)
  const callbackUrl = getSafeCallbackUrl(data.callbackURL)

  try {
    await getAuth().api.signInEmail({
      body: {
        email: data.email ?? "",
        password: data.password ?? "",
        rememberMe: data.rememberMe === "on",
      },
      headers: await headers(),
    })
  } catch (error) {
    redirect(
      `/sign-in?error=${encodeURIComponent(
        getErrorMessage(error, "Sign-in failed. Please try again.")
      )}`
    )
  }

  const target = callbackUrl === "/" ? "/dashboard" : callbackUrl
  const url = new URL(target, "http://localhost:3000")
  url.searchParams.set("toast", "signed-in")
  redirect(`${url.pathname}${url.search}`)
}
