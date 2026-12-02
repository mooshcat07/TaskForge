import { Skeleton } from "@/components/ui/skeleton"
import { PageHeaderLoading, TableLoading } from "../_components/page-loading"

export default function TasksLoading() {
  return <div aria-busy="true" aria-label="Loading tasks" className="mx-auto max-w-[1500px]"><PageHeaderLoading /><div className="mb-5 flex gap-5">{Array.from({ length: 5 }).map((_, index) => <Skeleton key={index} className="h-4 w-20" />)}</div><div className="mb-4 flex gap-2"><Skeleton className="h-9 w-64" /><Skeleton className="h-9 w-32" /><Skeleton className="h-9 w-32" /><Skeleton className="h-9 w-44" /></div><TableLoading /></div>
}
