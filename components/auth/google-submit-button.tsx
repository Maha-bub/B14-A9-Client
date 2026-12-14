"use client"

import { useFormStatus } from "react-dom"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"

export function GoogleSubmitButton({
  children,
}: {
  children: React.ReactNode
}) {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      variant="outline"
      size="lg"
      disabled={pending}
      className="w-full min-w-0"
    >
      {pending ? (
        <>
          <Loader2 className="animate-spin" aria-hidden />
          Redirecting to Google…
        </>
      ) : (
        children
      )}
    </Button>
  )
}
