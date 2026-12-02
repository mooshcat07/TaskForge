"use client"

import { useMemo, useState } from "react"
import { Grid2X2, List, Plus, Search, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { projects as initialProjects, type Project, type ProjectStatus } from "@/lib/mock-data"
import { ProjectCard } from "../_components/project-card"

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<ProjectStatus | "All">("All")
  const [view, setView] = useState<"grid" | "list">("grid")
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = useMemo(() => projects.filter((project) =>
    (status === "All" || project.status === status) &&
    project.name.toLowerCase().includes(search.toLowerCase())
  ), [projects, search, status])

  function createProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get("name") || "").trim()
    if (!name) return
    const project: Project = {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name,
      description: String(form.get("description") || ""),
      status: "Active",
      progress: 0,
      dueDate: String(form.get("dueDate") || "2027-03-31"),
      imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop",
      memberIds: ["akuzike"],
      members: [{ userId: "akuzike", role: "Project Lead", joinedAt: "2026-12-02" }],
    }
    setProjects((current) => [project, ...current])
    setDialogOpen(false)
  }

  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-semibold tracking-tight">Projects</h1><p className="mt-1 text-sm text-muted-foreground">Manage your projects and keep your team aligned.</p></div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button><Plus className="size-4" />Create Project</Button>} />
          <DialogContent>
            <DialogHeader><DialogTitle>Create project</DialogTitle></DialogHeader>
            <form onSubmit={createProject} className="space-y-4">
              <div><label className="mb-1.5 block text-sm font-medium" htmlFor="project-name">Project name</label><Input id="project-name" name="name" required placeholder="Website launch" /></div>
              <div><label className="mb-1.5 block text-sm font-medium" htmlFor="project-description">Description</label><Textarea id="project-description" name="description" required placeholder="What are you working on?" /></div>
              <div><label className="mb-1.5 block text-sm font-medium" htmlFor="project-date">Due date</label><Input id="project-date" name="dueDate" type="date" required /></div>
              <DialogFooter><Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">Create project</Button></DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1 sm:max-w-sm"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} className="pl-9" placeholder="Search projects" /></div>
        <Select value={status} onValueChange={(value) => setStatus(value as ProjectStatus | "All")}>
          <SelectTrigger className="w-[150px]"><SlidersHorizontal className="size-4" /><SelectValue /></SelectTrigger>
          <SelectContent>{["All", "Active", "Completed", "Archived"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
        </Select>
        <div className="ml-auto flex rounded-md border bg-card p-1">
          <Button variant={view === "grid" ? "secondary" : "ghost"} size="icon-sm" aria-label="Grid view" onClick={() => setView("grid")}><Grid2X2 /></Button>
          <Button variant={view === "list" ? "secondary" : "ghost"} size="icon-sm" aria-label="List view" onClick={() => setView("list")}><List /></Button>
        </div>
      </div>

      {filtered.length ? (
        <div className={view === "grid" ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3" : "grid gap-3"}>
          {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <div className="flex min-h-64 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">No projects match your search.</div>
      )}
    </div>
  )
}
