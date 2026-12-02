import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { users } from "@/lib/mock-data"

export function MemberAvatarGroup({ memberIds, limit = 4 }: { memberIds: string[]; limit?: number }) {
  const members = memberIds.map((id) => users.find((user) => user.id === id)).filter(Boolean)
  return (
    <div className="flex -space-x-2">
      {members.slice(0, limit).map((member) => (
        <Avatar key={member!.id} className="size-7 border-2 border-background" title={member!.name}>
          <AvatarImage src={member!.avatarUrl} alt={member!.name} />
          <AvatarFallback>{member!.name.split(" ").map((part) => part[0]).join("")}</AvatarFallback>
        </Avatar>
      ))}
      {members.length > limit && <div className="flex size-7 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] font-medium">+{members.length - limit}</div>}
    </div>
  )
}
