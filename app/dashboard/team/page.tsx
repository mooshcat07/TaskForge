"use client"

import { useMemo, useState } from "react"
import { Search, UserRound } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { projects, tasks, users } from "@/lib/mock-data"

export default function TeamPage() {
  const [search, setSearch] = useState("")
  const [role, setRole] = useState("All")
  const filtered = useMemo(() => users.filter((user) =>
    (role === "All" || user.role === role) &&
    (`${user.name} ${user.email}`).toLowerCase().includes(search.toLowerCase())
  ), [search, role])
  const completed = tasks.filter((task) => task.completed).length

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-6"><h1 className="text-2xl font-semibold">Team</h1><p className="mt-1 text-sm text-muted-foreground">Manage your team and see who's working on what.</p></div>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Total members", users.length], ["Active members", users.filter((user) => user.status === "active").length], ["Assigned tasks", tasks.length], ["Completed tasks", completed]].map(([label, value]) => <Card key={String(label)} className="gap-2 p-5"><span className="text-sm text-muted-foreground">{label}</span><span className="text-3xl font-semibold">{value}</span></Card>)}
      </div>
      <div className="mb-4 flex gap-2">
        <div className="relative max-w-sm flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} className="pl-9" placeholder="Search team" /></div>
        <Select value={role} onValueChange={(value) => value && setRole(value)}><SelectTrigger className="w-[150px]"><UserRound className="size-4" /><SelectValue /></SelectTrigger><SelectContent>{["All", "Owner", "Admin", "Manager", "Member", "Viewer"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
      </div>
      <div className="overflow-hidden rounded-lg border bg-card"><div className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Member</TableHead><TableHead>Role</TableHead><TableHead>Projects</TableHead><TableHead>Assigned tasks</TableHead><TableHead>Completed</TableHead></TableRow></TableHeader><TableBody>{filtered.map((user) => { const memberProjects = projects.filter((project) => project.memberIds.includes(user.id)); const assigned = tasks.filter((task) => task.assigneeId === user.id); return <TableRow key={user.id}><TableCell><div className="flex items-center gap-3"><Avatar className="size-9"><AvatarImage src={user.avatarUrl} alt={user.name} /><AvatarFallback>{user.name[0]}</AvatarFallback></Avatar><div><p className="font-medium">{user.name}</p><p className="text-xs text-muted-foreground">{user.email}</p></div></div></TableCell><TableCell>{user.role}</TableCell><TableCell>{memberProjects.map((project) => project.name).join(", ")}</TableCell><TableCell>{assigned.length}</TableCell><TableCell>{assigned.filter((task) => task.completed).length}</TableCell></TableRow> })}</TableBody></Table></div></div>
    </div>
  )
}
