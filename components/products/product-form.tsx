"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ImageUploadField } from "@/components/dashboard/image-upload-field"
import { clientApi, type Product } from "@/lib/api"

type ProductFormProps = { mode: "create" } | { mode: "edit"; product: Product }

const inputClass = "h-10"

export function ProductForm(props: ProductFormProps) {
  const router = useRouter()
  const isEdit = props.mode === "edit"
  const initial = isEdit ? props.product : null

  const [name, setName] = React.useState(initial?.name ?? "")
  const [description, setDescription] = React.useState(
    initial?.description ?? ""
  )
  const [image, setImage] = React.useState(initial?.image ?? "")
  const [price, setPrice] = React.useState(initial ? String(initial.price) : "")
  const [oldPrice, setOldPrice] = React.useState(
    initial?.oldPrice != null ? String(initial.oldPrice) : ""
  )
  const [deliveryTime, setDeliveryTime] = React.useState(
    initial?.deliveryTime ?? "25–35 min"
  )
  const [location, setLocation] = React.useState(initial?.location ?? "")
  const [badge, setBadge] = React.useState(initial?.badge ?? "")
  const [categories, setCategories] = React.useState(
    initial?.categories.join(", ") ?? ""
  )
  const [isVeg, setIsVeg] = React.useState(initial?.isVeg ?? false)
  const [isAvailable, setIsAvailable] = React.useState(
    initial?.isAvailable !== false
  )
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const payload: Record<string, unknown> = {
      name: name.trim(),
      description: description.trim(),
      image: image.trim(),
      price: Number(price),
      oldPrice: oldPrice.trim() === "" ? null : Number(oldPrice),
      deliveryTime: deliveryTime.trim() || "25–35 min",
      location: location.trim() === "" ? null : location.trim(),
      badge: badge.trim() === "" ? null : badge.trim(),
      categories: categories
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
      isVeg,
      isAvailable,
    }

    try {
      const { body } = isEdit
        ? await clientApi(`/api/products/${initial!._id}`, {
            method: "PATCH",
            body: JSON.stringify(payload),
          })
        : await clientApi("/api/products", {
            method: "POST",
            body: JSON.stringify(payload),
          })

      if (!body.success) {
        setError(body.message || "Could not save this pizza. Please try again.")
        return
      }

      toast.success(isEdit ? "Pizza updated" : "Pizza submitted for approval", {
        description: isEdit
          ? "Changes are saved."
          : "An admin will review it before it appears on the menu.",
      })
      router.push("/dashboard/vendor/products")
      router.refresh()
    } catch {
      setError("Could not reach PizzaHub. Please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl bg-card p-6 text-card-foreground shadow-sm ring-1 ring-foreground/10 sm:p-8"
    >
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {error}
        </p>
      )}

      <div className="space-y-2">
        <Label htmlFor="name">Pizza name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          maxLength={120}
          placeholder="e.g. Wood-fired margherita"
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          maxLength={1000}
          rows={4}
          placeholder="Describe the toppings, crust and what makes it special."
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        />
      </div>

      <ImageUploadField
        id="image"
        name="image"
        label="Pizza photo"
        value={image}
        onChange={setImage}
        hint="Upload a photo or paste a direct image URL. This is shown on the menu."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="price">Price ($)</Label>
          <Input
            id="price"
            type="number"
            min="0.01"
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="12.99"
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="oldPrice">Original price ($) — optional</Label>
          <Input
            id="oldPrice"
            type="number"
            min="0.01"
            step="0.01"
            value={oldPrice}
            onChange={(e) => setOldPrice(e.target.value)}
            placeholder="Leave empty if not on offer"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="deliveryTime">Delivery time</Label>
          <Input
            id="deliveryTime"
            value={deliveryTime}
            onChange={(e) => setDeliveryTime(e.target.value)}
            maxLength={30}
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="badge">Badge — optional</Label>
          <Input
            id="badge"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            maxLength={30}
            placeholder="e.g. Bestseller"
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location — optional</Label>
        <Input
          id="location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          maxLength={80}
          placeholder="e.g. Banani, Dhaka"
          className={inputClass}
        />
        <p className="text-xs text-muted-foreground">
          Where this pizza is sold from. Customers can filter the menu by
          location.
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="categories">Categories</Label>
        <Input
          id="categories"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
          required
          placeholder="bestseller, spicy"
          className={inputClass}
        />
        <p className="text-xs text-muted-foreground">
          Comma-separated, up to 5. Lowercase words such as bestseller, veggie,
          spicy or special.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-8 gap-y-3">
        <div className="flex items-start gap-2.5">
          <Checkbox
            id="isVeg"
            checked={isVeg}
            onCheckedChange={(checked) => setIsVeg(checked === true)}
            className="mt-0.5"
          />
          <Label htmlFor="isVeg" className="font-normal">
            Vegetarian
          </Label>
        </div>
        <div className="flex items-start gap-2.5">
          <Checkbox
            id="isAvailable"
            checked={isAvailable}
            onCheckedChange={(checked) => setIsAvailable(checked === true)}
            className="mt-0.5"
          />
          <Label htmlFor="isAvailable" className="font-normal">
            Available for ordering
          </Label>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Link
          href="/dashboard/vendor/products"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 w-full px-6 sm:w-auto"
          )}
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 w-full bg-[#E4572E] px-6 text-white hover:bg-[#C94A26] disabled:opacity-60 sm:w-auto dark:bg-[#E4572E] dark:hover:bg-[#C94A26]"
          )}
        >
          {pending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden />
              Saving…
            </>
          ) : isEdit ? (
            "Save changes"
          ) : (
            "Submit for approval"
          )}
        </button>
      </div>
    </form>
  )
}
