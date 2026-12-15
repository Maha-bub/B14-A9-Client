"use client"

import * as React from "react"

import { ImageUploadField } from "@/components/dashboard/image-upload-field"

export function ProfileImageField({ defaultValue }: { defaultValue: string }) {
  const [value, setValue] = React.useState(defaultValue)

  return (
    <ImageUploadField
      id="image"
      name="image"
      label="Profile photo"
      value={value}
      onChange={setValue}
      hint="Upload a photo or paste a direct image URL. Leave empty to remove your photo."
    />
  )
}
