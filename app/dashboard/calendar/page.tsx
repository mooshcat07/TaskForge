"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, startOfMonth, startOfWeek, subMonths } from "date-fns"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { projects, tasks } from "@/lib/mock-data"

export default function CalendarPage() {
  const [month, setMonth] = useState(new Date(2026, 11, 1))
  const [projectId, setProjectId] = useState("All")
  const [selectedDate, setSelectedDate] = useState("2026-12-02")

  const days = useMemo(() => eachDayOfInterval({
    start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
  }), [month])
  const visibleTasks = tasks.filter((task) => projectId === "All" || task.projectId === projectId)
  const selectedTasks = visibleTasks.filter((task) => task.dueDate === selectedDate)

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-semibold">Calendar</h1><p className="mt-1 text-sm text-muted-foreground">See your schedule and upcoming deadlines.</p></div><div className="flex gap-2"><Select value={projectId} onValueChange={(value) => value && setProjectId(value)}><SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="All">All projects</SelectItem>{projects.map((project) => <SelectItem key={project.id} value={project.id}>{project.name}</SelectItem>)}</SelectContent></Select><Button variant="outline" onClick={() => setMonth(new Date(2026, 11, 1))}>Today</Button></div></div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="gap-0 p-0 overflow-hidden">
          <div className="flex h-14 items-center justify-between border-b px-4"><h2 className="font-semibold">{format(month, "MMMM yyyy")}</h2><div className="flex gap-1"><Button variant="ghost" size="icon-sm" onClick={() => setMonth(subMonths(month, 1))} aria-label="Previous month"><ChevronLeft /></Button><Button variant="ghost" size="icon-sm" onClick={() => setMonth(addMonths(month, 1))} aria-label="Next month"><ChevronRight /></Button></div></div>
          <div className="grid grid-cols-7 border-b text-center text-xs font-medium text-muted-foreground">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <div key={day} className="py-2">{day}</div>)}</div>
          <div className="grid grid-cols-7">
            {days.map((day) => {
              const date = format(day, "yyyy-MM-dd")
              const dayTasks = visibleTasks.filter((task) => task.dueDate === date)
              return <button key={date} onClick={() => setSelectedDate(date)} className={`min-h-24 border-b border-r p-2 text-left transition-colors hover:bg-muted/50 ${day.getMonth() !== month.getMonth() ? "bg-muted/20 text-muted-foreground" : ""} ${selectedDate === date ? "bg-muted/60" : ""}`}><span className="text-xs">{day.getDate()}</span><div className="mt-1 space-y-1">{dayTasks.slice(0, 2).map((task) => <div key={task.id} className={`truncate rounded px-1.5 py-1 text-[10px] ${task.priority === "Urgent" ? "bg-red-100 text-red-700" : task.priority === "High" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>{task.title}</div>)}</div></button>
            })}
          </div>
        </Card>
        <Card className="p-5"><h2 className="font-semibold">{format(new Date(`${selectedDate}T12:00:00`), "EEEE, MMM d")}</h2>{selectedTasks.length ? <div className="mt-4 space-y-3">{selectedTasks.map((task) => <button key={task.id} className="w-full rounded-md border p-3 text-left hover:bg-muted/40"><p className="text-sm font-medium">{task.title}</p><p className="mt-1 text-xs text-muted-foreground">{projects.find((project) => project.id === task.projectId)?.name}</p></button>)}</div> : <p className="mt-4 text-sm text-muted-foreground">No tasks scheduled for this date.</p>}</Card>
      </div>
    </div>
  )
}
