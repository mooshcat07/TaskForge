import { Badge } from "@/components/ui/badge"
import type { TaskPriority } from "@/lib/mock-data"

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const styles: Record<TaskPriority, string> = {
    Low: "border-slate-200 bg-slate-50 text-slate-600",
    Medium: "border-blue-200 bg-blue-50 text-blue-700",
    High: "border-amber-200 bg-amber-50 text-amber-700",
    Urgent: "border-red-200 bg-red-50 text-red-700",
  }
  return <Badge variant="outline" className={styles[priority]}>{priority}</Badge>
}
