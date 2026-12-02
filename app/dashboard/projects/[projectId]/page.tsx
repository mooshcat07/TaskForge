import { notFound } from "next/navigation"
import { projects } from "@/lib/mock-data"
import { ProjectWorkspace } from "./_components/project-workspace"

export default async function ProjectDetailsPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const project = projects.find((item) => item.id === projectId)
  if (!project) notFound()
  return <ProjectWorkspace project={project} />
}
