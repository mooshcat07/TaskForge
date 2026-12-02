"use client"

import Link from "next/link"
import { ArrowUpRight, CheckCircle2, FolderKanban, Clock3, Plus, CalendarDays } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { activities, currentUser, projects, tasks, users } from "@/lib/mock-data"
import { MemberAvatarGroup } from "./_components/member-avatar-group"
import { PriorityBadge } from "./_components/priority-badge"
import { StatusBadge } from "./_components/status-badge"

const chartData = [
  { name: "May", completed: 18 }, { name: "Jun", completed: 24 }, { name: "Jul", completed: 29 },
  { name: "Aug", completed: 36 }, { name: "Sep", completed: 43 }, { name: "Oct", completed: 51 },
  { name: "Nov", completed: 58 }, { name: "Dec", completed: 68 },
]

export default function OverviewPage() {
  const recentProjects = projects.slice(0, 4)
  const recentActivities = [...activities]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 8)
  const upcoming = tasks.filter((task) => !task.completed).slice(0, 5)
  const stats = [
    { label: "Total Projects", value: projects.length, detail: "2 added this month", icon: FolderKanban, positive: true },
    { label: "Active Tasks", value: tasks.filter((task) => !task.completed).length, detail: "8 due this week", icon: CheckCircle2, positive: true },
    { label: "Completed Tasks", value: tasks.filter((task) => task.completed).length, detail: "+12% this month", icon: ArrowUpRight, positive: true },
    { label: "Overdue Tasks", value: 3, detail: "Needs attention", icon: Clock3, positive: false },
  ]

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Wednesday, December 2</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Good morning, Akuzike</h1>
          <p className="mt-1 text-sm text-muted-foreground">Here&apos;s what&apos;s happening across your workspace.</p>
        </div>
        <Link href="/dashboard/projects"><Button><Plus className="size-4" />Create Project</Button></Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="gap-2 p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
                <div className="flex size-8 items-center justify-center rounded-md bg-muted"><Icon className="size-4" /></div>
              </div>
              <div className="text-3xl font-semibold">{stat.value}</div>
              <p className={stat.positive ? "text-xs text-emerald-600" : "text-xs text-red-600"}>{stat.detail}</p>
            </Card>
          )
        })}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,.75fr)]">
        <Card className="gap-4 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Projects</h2>
            <Link href="/dashboard/projects" className="text-sm text-muted-foreground hover:text-foreground">View all</Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {recentProjects.map((project) => (
              <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="rounded-lg border p-4 transition-colors hover:bg-muted/40">
                <div className="flex items-start justify-between gap-3">
                  <div><h3 className="font-medium">{project.name}</h3><p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{project.description}</p></div>
                  <StatusBadge status={project.status} />
                </div>
                <div className="mt-4"><div className="mb-2 flex justify-between text-xs"><span className="text-muted-foreground">Progress</span><span>{project.progress}%</span></div><Progress value={project.progress} /></div>
                <div className="mt-4 flex items-center justify-between"><MemberAvatarGroup memberIds={project.memberIds} /><span className="flex items-center gap-1 text-xs text-muted-foreground"><CalendarDays className="size-3" />{project.dueDate}</span></div>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="gap-0 p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">My Upcoming Tasks</h2><Link href="/dashboard/tasks" className="text-sm text-muted-foreground">View all</Link></div>
          <div className="divide-y">
            {upcoming.map((task) => (
              <div key={task.id} className="flex items-center gap-3 py-3">
                <Checkbox aria-label={`Complete ${task.title}`} />
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{task.title}</p><p className="mt-1 text-xs text-muted-foreground">{task.dueDate}</p></div>
                <PriorityBadge priority={task.priority} />
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(280px,.8fr)]">
        <Card className="gap-4 p-5 shadow-sm">
          <CardHeader className="p-0"><CardTitle className="text-base">Project Progress</CardTitle></CardHeader>
          <CardContent className="h-64 p-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ left: -20, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="completed" stroke="#111827" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="gap-4 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Activity</h2>
            {activities.length > recentActivities.length && (
              <Button variant="outline" size="sm" render={<Link href="/dashboard/activity" />} nativeButton={false}>See more</Button>
            )}
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const actor = users.find((user) => user.id === activity.actorId)!
              const project = projects.find((item) => item.id === activity.projectId)!
              return (
                <div key={activity.id} className="flex gap-3">
                  <Avatar className="size-8"><AvatarImage src={actor.avatarUrl} alt={actor.name} /><AvatarFallback>{actor.name[0]}</AvatarFallback></Avatar>
                  <div className="min-w-0 text-sm"><span className="font-medium">{actor.name}</span>{" "}<span className="text-muted-foreground">{activity.action}</span><p className="mt-1 text-xs text-muted-foreground">{project.name} · {new Date(activity.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p></div>
                </div>
              )
            })}
          </div>
        </Card>
      </section>
    </div>
  )
}
