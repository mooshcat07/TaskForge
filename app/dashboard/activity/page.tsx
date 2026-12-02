"use client"

import { useMemo, useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { activities, projects, users } from "@/lib/mock-data"

export default function ActivityPage() {
  const [filter, setFilter] = useState("All Activity")
  const filtered = useMemo(() => activities.filter((activity) => filter === "All Activity" || activity.type === (filter === "Projects" ? "project" : filter === "Tasks" ? "task" : "team")), [filter])

  const groups = [
    { label: "Today", items: filtered.filter((item) => item.timestamp.startsWith("2026-12-02")) },
    { label: "Yesterday", items: filtered.filter((item) => item.timestamp.startsWith("2026-12-01")) },
    { label: "Earlier this week", items: filtered.filter((item) => item.timestamp.startsWith("2026-11-") && Number(item.timestamp.slice(8, 10)) >= 27 && Number(item.timestamp.slice(8, 10)) <= 30) },
    { label: "Older", items: filtered.filter((item) => item.timestamp.startsWith("2026-11-") && Number(item.timestamp.slice(8, 10)) < 27) },
  ]

  return (
    <div className="mx-auto max-w-[1000px]">
      <div className="mb-6"><h1 className="text-2xl font-semibold">Activity</h1><p className="mt-1 text-sm text-muted-foreground">See what's happening across your projects.</p></div>
      <div className="mb-5 flex gap-2 border-b">{["All Activity", "Projects", "Tasks", "Team"].map((item) => <button key={item} onClick={() => setFilter(item)} className={`border-b-2 px-3 pb-3 text-sm ${filter === item ? "border-foreground font-medium" : "border-transparent text-muted-foreground"}`}>{item}</button>)}</div>
      <Card className="p-5">
        {groups.map((group) => group.items.length ? <section key={group.label} className="mb-6 last:mb-0"><h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{group.label}</h2><div className="space-y-5">{group.items.map((activity) => { const actor = users.find((user) => user.id === activity.actorId)!; const project = projects.find((item) => item.id === activity.projectId)!; return <div key={activity.id} className="flex gap-3"><Avatar className="size-9"><AvatarImage src={actor.avatarUrl} alt={actor.name} /><AvatarFallback>{actor.name[0]}</AvatarFallback></Avatar><div><p className="text-sm"><span className="font-medium">{actor.name}</span> <span className="text-muted-foreground">{activity.action}</span></p><p className="mt-1 text-xs text-muted-foreground">{project.name} · {new Date(activity.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p></div></div> })}</div></section> : null)}
      </Card>
    </div>
  )
}
