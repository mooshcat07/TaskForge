import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div aria-busy="true" aria-label="Loading dashboard" className="mx-auto max-w-[1500px]">
      <div className="mb-6 flex items-end justify-between"><div className="space-y-2"><Skeleton className="h-4 w-36" /><Skeleton className="h-7 w-64" /><Skeleton className="h-4 w-80" /></div><Skeleton className="h-9 w-32" /></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="rounded-lg border bg-card p-5"><Skeleton className="h-4 w-24" /><Skeleton className="mt-4 h-8 w-16" /><Skeleton className="mt-3 h-3 w-28" /></div>)}</div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,.75fr)]"><div className="grid gap-4 rounded-lg border bg-card p-5 md:grid-cols-2">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="rounded-md border p-4"><Skeleton className="h-5 w-40" /><Skeleton className="mt-3 h-3 w-full" /><Skeleton className="mt-5 h-2 w-full" /></div>)}</div><div className="rounded-lg border bg-card p-5"><Skeleton className="h-5 w-40" />{Array.from({ length: 5 }).map((_, index) => <div key={index} className="mt-5 flex gap-3"><Skeleton className="size-8 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-3 w-20" /></div></div>)}</div></div>
      <span className="sr-only" role="status">Loading dashboard</span>
    </div>
  )
}
