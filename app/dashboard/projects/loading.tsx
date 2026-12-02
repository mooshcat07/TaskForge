import { PageHeaderLoading, CardGridLoading } from "../_components/page-loading"

export default function ProjectsLoading() {
  return <div aria-busy="true" aria-label="Loading projects" className="mx-auto max-w-[1500px]"><PageHeaderLoading /><CardGridLoading /></div>
}
