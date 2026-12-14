"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { getSafeCallbackUrl } from "@/lib/safe-callback"

const roles = ["customer", "vendor", "admin"] as const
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

  try {
    await auth.api.signUpEmail({
      body: {
        name: data.name ?? "",
        email: data.email ?? "",
        password: data.password ?? "",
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

  redirect("/?toast=registered")
}

export async function signInAction(formData: FormData) {
  const data = toRecord(formData)
  const callbackUrl = getSafeCallbackUrl(data.callbackURL)

  try {
    await auth.api.signInEmail({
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

  const url = new URL(callbackUrl, "http://localhost:3000")
  url.searchParams.set("toast", "signed-in")
  redirect(`${url.pathname}${url.search}`)
}
