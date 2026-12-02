import { Badge } from "@/components/ui/badge"
import type { ProjectStatus, TaskStatus } from "@/lib/mock-data"

export function StatusBadge({ status }: { status: ProjectStatus | TaskStatus }) {
  const styles: Record<string, string> = {
    Active: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Completed: "border-slate-200 bg-slate-100 text-slate-700",
    Archived: "border-violet-200 bg-violet-50 text-violet-700",
    "To Do": "border-slate-200 bg-slate-50 text-slate-600",
    "In Progress": "border-blue-200 bg-blue-50 text-blue-700",
    "In Review": "border-amber-200 bg-amber-50 text-amber-700",
    Done: "border-emerald-200 bg-emerald-50 text-emerald-700",
  }
  return <Badge variant="outline" className={styles[status]}>{status}</Badge>
}
