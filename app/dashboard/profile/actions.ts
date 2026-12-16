"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { getAuth } from "@/lib/auth"
import { requireSessionUser } from "@/lib/dashboard-guard"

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

export async function updateProfileAction(formData: FormData) {
  await requireSessionUser("/dashboard/profile")

  const data = Object.fromEntries(formData.entries()) as Record<string, string>
  const name = data.name?.trim() ?? ""
  const image = data.image?.trim() ?? ""

  if (!name) {
    redirect(
      `/dashboard/profile/edit?error=${encodeURIComponent(
        "Please enter your name."
      )}`
    )
  }

  let imageValue: string | null = null

  if (image) {
    try {
      const url = new URL(image)
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new Error("Invalid protocol")
      }
      imageValue = url.toString()
    } catch {
      redirect(
        `/dashboard/profile/edit?error=${encodeURIComponent(
          "Please enter a valid image URL, or leave it empty."
        )}`
      )
    }
  }

  try {
    await getAuth().api.updateUser({
      body: { name, image: imageValue },
      headers: await headers(),
    })
  } catch (error) {
    redirect(
      `/dashboard/profile/edit?error=${encodeURIComponent(
        getErrorMessage(error, "Profile update failed. Please try again.")
      )}`
    )
  }

  redirect("/dashboard/profile?toast=profile-updated")
}
