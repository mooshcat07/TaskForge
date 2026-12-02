"use client"

import { useState } from "react"
import { CalendarDays, Plus, MoreHorizontal, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Project } from "@/lib/mock-data"
import { activities, comments, tasks, users, type Task, type TaskStatus } from "@/lib/mock-data"
import { MemberAvatarGroup } from "../../../_components/member-avatar-group"
import { PriorityBadge } from "../../../_components/priority-badge"
import { StatusBadge } from "../../../_components/status-badge"

const columns: TaskStatus[] = ["To Do", "In Progress", "In Review", "Done"]

export function ProjectWorkspace({ project }: { project: Project }) {
  const [taskList, setTaskList] = useState(tasks.filter((task) => task.projectId === project.id))
  const projectActivities = activities.filter((activity) => activity.projectId === project.id)
  const [activeTab, setActiveTab] = useState("overview")

  function moveTask(taskId: string, status: TaskStatus) {
    setTaskList((current) => current.map((task) => task.id === taskId ? { ...task, status, completed: status === "Done" } : task))
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><div className="flex items-center gap-3"><h1 className="text-2xl font-semibold">{project.name}</h1><StatusBadge status={project.status} /></div><p className="mt-2 max-w-2xl text-sm text-muted-foreground">{project.description}</p></div>
          <div className="flex items-center gap-2"><Button variant="outline"><Users className="size-4" />Add Member</Button><Button variant="ghost" size="icon" aria-label="Project settings"><MoreHorizontal /></Button></div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <MemberAvatarGroup memberIds={project.memberIds} />
          <span className="flex items-center gap-1 text-sm text-muted-foreground"><CalendarDays className="size-4" />Due {project.dueDate}</span>
          <div className="w-48"><div className="mb-1 flex justify-between text-xs"><span className="text-muted-foreground">Progress</span><span>{project.progress}%</span></div><Progress value={project.progress} /></div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6 h-10 rounded-none border-b bg-transparent p-0">
          {["Overview", "Board", "List", "Members", "Activity"].map((tab) => <TabsTrigger key={tab} value={tab.toLowerCase()} className="rounded-none border-b-2 border-transparent px-4 data-[active]:border-foreground data-[active]:bg-transparent data-[active]:shadow-none">{tab}</TabsTrigger>)}
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[["Total tasks", taskList.length], ["Completed", taskList.filter((task) => task.completed).length], ["Pending", taskList.filter((task) => !task.completed).length], ["Overdue", taskList.filter((task) => !task.completed && task.dueDate < "2026-12-02").length]].map(([label, value]) => <Card key={String(label)} className="gap-2 p-5"><span className="text-sm text-muted-foreground">{label}</span><span className="text-3xl font-semibold">{value}</span></Card>)}
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <Card className="p-5"><h2 className="font-semibold">Recent project activity</h2><div className="mt-4 space-y-4">{projectActivities.slice(0, 5).map((activity) => { const actor = users.find((user) => user.id === activity.actorId)!; return <div key={activity.id} className="flex gap-3 text-sm"><Avatar className="size-8"><AvatarImage src={actor.avatarUrl} /><AvatarFallback>{actor.name[0]}</AvatarFallback></Avatar><p><span className="font-medium">{actor.name}</span> <span className="text-muted-foreground">{activity.action}</span></p></div> })}</div></Card>
            <Card className="p-5"><h2 className="font-semibold">Upcoming deadlines</h2><div className="mt-4 divide-y">{taskList.filter((task) => !task.completed).slice(0, 5).map((task) => <div key={task.id} className="flex items-center justify-between py-3"><span className="text-sm font-medium">{task.title}</span><span className="text-xs text-muted-foreground">{task.dueDate}</span></div>)}</div></Card>
          </div>
        </TabsContent>

        <TabsContent value="board">
          <div className="mb-4 flex justify-end"><Dialog><DialogTrigger render={<Button><Plus className="size-4" />Create Task</Button>} /><DialogContent><DialogHeader><DialogTitle>Create task</DialogTitle></DialogHeader><form className="space-y-4"><Input required placeholder="Task title" /><Select><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{columns.map((column) => <SelectItem key={column} value={column}>{column}</SelectItem>)}</SelectContent></Select><Button type="submit" className="w-full">Create task</Button></form></DialogContent></Dialog></div>
          <div className="grid min-w-[900px] grid-cols-4 gap-4">
            {columns.map((column) => (
              <div key={column} className="rounded-lg border bg-muted/30 p-3">
                <div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold">{column}</h3><span className="text-xs text-muted-foreground">{taskList.filter((task) => task.status === column).length}</span></div>
                <div className="space-y-3">
                  {taskList.filter((task) => task.status === column).map((task) => {
                    const assignee = users.find((user) => user.id === task.assigneeId)!
                    return <Card key={task.id} className="gap-3 p-3 shadow-sm"><h4 className="text-sm font-medium">{task.title}</h4><div className="flex items-center justify-between"><PriorityBadge priority={task.priority} /><Avatar className="size-7"><AvatarImage src={assignee.avatarUrl} /><AvatarFallback>{assignee.name[0]}</AvatarFallback></Avatar></div><div className="flex items-center justify-between text-xs text-muted-foreground"><span>{task.dueDate}</span><span>{task.commentCount} comments</span></div><Select value={task.status} onValueChange={(value) => moveTask(task.id, value as TaskStatus)}><SelectTrigger className="h-7 text-xs"><SelectValue /></SelectTrigger><SelectContent>{columns.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></Card>
                  })}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list"><div className="overflow-x-auto rounded-lg border bg-card"><Table><TableHeader><TableRow><TableHead>Task</TableHead><TableHead>Assignee</TableHead><TableHead>Priority</TableHead><TableHead>Status</TableHead><TableHead>Due date</TableHead></TableRow></TableHeader><TableBody>{taskList.map((task) => { const assignee = users.find((user) => user.id === task.assigneeId)!; return <TableRow key={task.id}><TableCell className="font-medium">{task.title}</TableCell><TableCell>{assignee.name}</TableCell><TableCell><PriorityBadge priority={task.priority} /></TableCell><TableCell><StatusBadge status={task.status} /></TableCell><TableCell>{task.dueDate}</TableCell></TableRow> })}</TableBody></Table></div></TabsContent>

        <TabsContent value="members"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{project.members.map((member) => { const user = users.find((item) => item.id === member.userId)!; return <Card key={member.userId} className="flex-row items-center gap-3 p-4"><Avatar className="size-10"><AvatarImage src={user.avatarUrl} /><AvatarFallback>{user.name[0]}</AvatarFallback></Avatar><div className="min-w-0"><p className="font-medium">{user.name}</p><p className="truncate text-xs text-muted-foreground">{user.email}</p><p className="mt-1 text-xs">{member.role}</p></div></Card> })}</div></TabsContent>

        <TabsContent value="activity"><Card className="p-5"><div className="space-y-5">{projectActivities.map((activity) => { const actor = users.find((user) => user.id === activity.actorId)!; return <div key={activity.id} className="flex gap-3"><Avatar className="size-9"><AvatarImage src={actor.avatarUrl} /><AvatarFallback>{actor.name[0]}</AvatarFallback></Avatar><div><p className="text-sm"><span className="font-medium">{actor.name}</span> <span className="text-muted-foreground">{activity.action}</span></p><p className="mt-1 text-xs text-muted-foreground">{new Date(activity.timestamp).toLocaleString()}</p></div></div> })}</div></Card></TabsContent>
      </Tabs>
    </div>
  )
}
