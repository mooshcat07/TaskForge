import Image from "next/image"
import Link from "next/link"
import { MoreHorizontal, CalendarDays } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { MemberAvatarGroup } from "./member-avatar-group"
import { StatusBadge } from "./status-badge"
import type { Project } from "@/lib/mock-data"
import { tasks } from "@/lib/mock-data"

export function ProjectCard({ project }: { project: Project }) {
  const count = tasks.filter((task) => task.projectId === project.id).length
  return (
    <Card className="gap-0 overflow-hidden p-0 shadow-sm">
      <Link href={`/dashboard/projects/${project.id}`} className="block">
        <div className="relative h-36 overflow-hidden bg-muted">
          <Image src={project.imageUrl} alt="" fill className="object-cover transition-transform duration-300 hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/dashboard/projects/${project.id}`} className="min-w-0">
            <h3 className="truncate font-semibold">{project.name}</h3>
          </Link>
          <Button variant="ghost" size="icon-xs" aria-label={`Options for ${project.name}`}><MoreHorizontal /></Button>
        </div>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <StatusBadge status={project.status} />
          <span className="text-xs text-muted-foreground">{count} tasks</span>
        </div>
        <div className="mt-4">
          <div className="mb-2 flex justify-between text-xs"><span className="text-muted-foreground">Progress</span><span className="font-medium">{project.progress}%</span></div>
          <Progress value={project.progress} />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <MemberAvatarGroup memberIds={project.memberIds} />
          <div className="flex items-center gap-1 text-xs text-muted-foreground"><CalendarDays className="size-3.5" />{project.dueDate}</div>
        </div>
      </div>
    </Card>
  )
}
