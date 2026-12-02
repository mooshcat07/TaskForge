"use client"

import { useMemo, useState } from "react"
import { Plus, Search, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { tasks as initialTasks, projects, users, currentUser, type TaskPriority, type TaskStatus } from "@/lib/mock-data"
import { PriorityBadge } from "../_components/priority-badge"
import { StatusBadge } from "../_components/status-badge"

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks)
  const [search, setSearch] = useState("")
  const [priority, setPriority] = useState<TaskPriority | "All">("All")
  const [status, setStatus] = useState<TaskStatus | "All">("All")
  const [projectId, setProjectId] = useState("All")
  const [selected, setSelected] = useState<typeof tasks[number] | null>(null)
  const [filter, setFilter] = useState("All Tasks")

  const filtered = useMemo(() => tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase())
    const matchesPriority = priority === "All" || task.priority === priority
    const matchesStatus = status === "All" || task.status === status
    const matchesProject = projectId === "All" || task.projectId === projectId
    const matchesFilter =
      filter === "All Tasks" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Today" && task.dueDate === "2026-12-02") ||
      (filter === "Overdue" && !task.completed && task.dueDate < "2026-12-02") ||
      (filter === "Upcoming" && task.dueDate > "2026-12-02")
    return matchesSearch && matchesPriority && matchesStatus && matchesProject && matchesFilter
  }), [tasks, search, priority, status, projectId, filter])

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed, status: task.completed ? "To Do" : "Done" } : task))
  }

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-semibold tracking-tight">My Tasks</h1><p className="mt-1 text-sm text-muted-foreground">Stay on top of your work and keep moving forward.</p></div>
        <Button><Plus className="size-4" />Create Task</Button>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 border-b">
        {["All Tasks", "Today", "Upcoming", "Overdue", "Completed"].map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={`border-b-2 px-3 pb-3 text-sm ${filter === item ? "border-foreground font-medium" : "border-transparent text-muted-foreground"}`}>{item}</button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative min-w-[220px] flex-1 sm:max-w-sm"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} className="pl-9" placeholder="Search tasks" /></div>
        <Select value={priority} onValueChange={(value) => setPriority(value as TaskPriority | "All")}><SelectTrigger className="w-[130px]"><SlidersHorizontal className="size-4" /><SelectValue /></SelectTrigger><SelectContent>{["All", "Low", "Medium", "High", "Urgent"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
        <Select value={status} onValueChange={(value) => setStatus(value as TaskStatus | "All")}><SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger><SelectContent>{["All", "To Do", "In Progress", "In Review", "Done"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select>
        <Select value={projectId} onValueChange={(value) => value && setProjectId(value)}><SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="All">All projects</SelectItem>{projects.map((project) => <SelectItem key={project.id} value={project.id}>{project.name}</SelectItem>)}</SelectContent></Select>
      </div>

      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead className="w-10"></TableHead><TableHead>Task name</TableHead><TableHead>Project</TableHead><TableHead>Priority</TableHead><TableHead>Status</TableHead><TableHead>Due date</TableHead><TableHead>Assignee</TableHead></TableRow></TableHeader>
            <TableBody>
              {filtered.map((task) => {
                const project = projects.find((item) => item.id === task.projectId)!
                const assignee = users.find((item) => item.id === task.assigneeId)!
                return (
                  <TableRow key={task.id}>
                    <TableCell><Checkbox checked={task.completed} onCheckedChange={() => toggleTask(task.id)} aria-label={`Complete ${task.title}`} /></TableCell>
                    <TableCell><Sheet><SheetTrigger render={<button className={`text-left font-medium hover:underline ${task.completed ? "text-muted-foreground line-through" : ""}`}>{task.title}</button>} /><SheetContent><SheetHeader><SheetTitle>{task.title}</SheetTitle></SheetHeader><div className="mt-6 space-y-5 text-sm"><p className="text-muted-foreground">{task.description}</p><div className="flex justify-between"><span className="text-muted-foreground">Project</span><span>{project.name}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Status</span><StatusBadge status={task.status} /></div><div className="flex justify-between"><span className="text-muted-foreground">Priority</span><PriorityBadge priority={task.priority} /></div><div className="flex justify-between"><span className="text-muted-foreground">Due date</span><span>{task.dueDate}</span></div><Button onClick={() => toggleTask(task.id)} variant="outline" className="w-full">{task.completed ? "Mark incomplete" : "Mark complete"}</Button></div></SheetContent></Sheet></TableCell>
                    <TableCell className="text-muted-foreground">{project.name}</TableCell>
                    <TableCell><PriorityBadge priority={task.priority} /></TableCell>
                    <TableCell><StatusBadge status={task.status} /></TableCell>
                    <TableCell className={task.dueDate < "2026-12-02" && !task.completed ? "text-red-600" : "text-muted-foreground"}>{task.dueDate}</TableCell>
                    <TableCell><Avatar className="size-7"><AvatarImage src={assignee.avatarUrl} alt={assignee.name} /><AvatarFallback>{assignee.name[0]}</AvatarFallback></Avatar></TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
