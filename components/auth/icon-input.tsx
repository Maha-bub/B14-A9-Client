import { Input } from "@/components/ui/input"
import type { LucideIcon } from "lucide-react"

type IconInputProps = React.ComponentProps<"input"> & {
  icon: LucideIcon
}

export function IconInput({ icon: Icon, className, ...props }: IconInputProps) {
  return (
    <div className="relative w-full min-w-0">
      <Icon
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input className={`h-10 pl-9 ${className ?? ""}`} {...props} />
    </div>
  )
}
