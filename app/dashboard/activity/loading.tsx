import { Skeleton } from "@/components/ui/skeleton"
import { PageHeaderLoading } from "../_components/page-loading"

export default function ActivityLoading() {
  return <div aria-busy="true" aria-label="Loading activity" className="mx-auto max-w-[1000px]"><PageHeaderLoading /><div className="rounded-lg border bg-card p-5"><Skeleton className="h-4 w-24" />{Array.from({ length: 8 }).map((_, index) => <div key={index} className="mt-6 flex gap-3"><Skeleton className="size-9 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-32" /></div></div>)}</div></div>
}
