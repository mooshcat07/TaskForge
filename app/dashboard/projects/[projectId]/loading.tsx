import { Skeleton } from "@/components/ui/skeleton"

export default function ProjectLoading() {
  return (
    <div aria-busy="true" aria-label="Loading project" className="mx-auto max-w-[1500px]">
      <div className="mb-6"><div className="flex items-start justify-between"><div className="space-y-3"><Skeleton className="h-7 w-64" /><Skeleton className="h-4 w-96" /></div><Skeleton className="h-9 w-28" /></div><div className="mt-5 flex items-center gap-5"><div className="flex -space-x-2">{Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="size-7 rounded-full border-2 border-card" />)}</div><Skeleton className="h-4 w-32" /><Skeleton className="h-2 w-48" /></div></div>
      <div className="mb-6 flex gap-4 border-b pb-3">{["Overview", "Board", "List", "Members", "Activity"].map((tab) => <Skeleton key={tab} className="h-4 w-16" />)}</div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="rounded-lg border bg-card p-5"><Skeleton className="h-4 w-24" /><Skeleton className="mt-4 h-8 w-16" /></div>)}</div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">{Array.from({ length: 2 }).map((_, index) => <div key={index} className="rounded-lg border bg-card p-5"><Skeleton className="h-5 w-40" />{Array.from({ length: 5 }).map((__, rowIndex) => <Skeleton key={rowIndex} className="mt-5 h-10 w-full" />)}</div>)}</div>
    </div>
  )
}
