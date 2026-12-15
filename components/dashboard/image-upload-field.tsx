"use client"

import * as React from "react"
import { ImagePlus, Loader2, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { API_BASE_URL } from "@/lib/api"

type ImageUploadFieldProps = {
  id: string
  label: string
  /** Form field name the URL is submitted under. */
  name: string
  value: string
  onChange: (value: string) => void
  hint?: string
}

/**
 * Image URL field with an upload button. Uploads go through the Express
 * backend (ImgBB key stays server-side); the resulting URL fills the field.
 */
export function ImageUploadField({
  id,
  label,
  name,
  value,
  onChange,
  hint,
}: ImageUploadFieldProps) {
  const fileRef = React.useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleFile(file: File | undefined) {
    if (!file) return
    setError(null)
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("image", file)
      const response = await fetch(`${API_BASE_URL}/api/uploads/image`, {
        method: "POST",
        credentials: "include",
        body: formData,
      })
      const body = (await response.json().catch(() => null)) as {
        success?: boolean
        message?: string
        data?: { url?: string }
      } | null
      const url = body?.data?.url
      if (!response.ok || !body?.success || !url) {
        const message =
          body?.message || "Image upload failed. Please try again."
        setError(message)
        toast.error("Upload failed", { description: message })
        return
      }
      onChange(url)
      toast.success("Image uploaded")
    } catch {
      const message = "Could not reach PizzaHub. Please try again."
      setError(message)
      toast.error("Upload failed", { description: message })
    } finally {
      setUploading(false)
      if (fileRef.current) {
        fileRef.current.value = ""
      }
    }
  }

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          id={id}
          name={name}
          type="text"
          inputMode="url"
          autoComplete="off"
          placeholder="Paste an image URL or upload a file"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 min-w-0 flex-1"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          aria-label="Choose an image file to upload"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
        <Button
          type="button"
          variant="outline"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="h-10 shrink-0"
        >
          {uploading ? (
            <>
              <Loader2 className="animate-spin" aria-hidden />
              Uploading…
            </>
          ) : (
            <>
              <ImagePlus aria-hidden />
              Upload image
            </>
          )}
        </Button>
      </div>

      {value && (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt=""
            className="h-16 w-24 rounded-lg object-cover ring-1 ring-foreground/10"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-destructive"
          >
            <X className="size-4" aria-hidden />
            Remove image
          </button>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      <p className="text-xs text-muted-foreground">
        Uploads accept JPEG, PNG, WebP or GIF up to 5MB.
      </p>
    </div>
  )
}
