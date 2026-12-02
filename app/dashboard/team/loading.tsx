import { Skeleton } from "@/components/ui/skeleton"
import { PageHeaderLoading, TableLoading } from "../_components/page-loading"

export default function TeamLoading() {
  return <div aria-busy="true" aria-label="Loading team" className="mx-auto max-w-[1500px]"><PageHeaderLoading /><div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="rounded-lg border bg-card p-5"><Skeleton className="h-4 w-24" /><Skeleton className="mt-4 h-8 w-16" /></div>)}</div><TableLoading rows={9} /></div>
}
