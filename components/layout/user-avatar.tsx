import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getInitials, type SessionUser } from "./session-user"

export function UserAvatar({
  user,
  size = "default",
}: {
  user: SessionUser
  size?: "default" | "sm" | "lg"
}) {
  return (
    <Avatar size={size}>
      {user.image && <AvatarImage src={user.image} alt={user.name} />}
      <AvatarFallback>{getInitials(user)}</AvatarFallback>
    </Avatar>
  )
}
