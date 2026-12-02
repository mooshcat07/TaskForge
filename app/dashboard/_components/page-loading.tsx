import { Skeleton } from "@/components/ui/skeleton"

export function PageHeaderLoading() {
  return (
    <div className="mb-6 flex items-end justify-between">
      <div className="space-y-2"><Skeleton className="h-7 w-44" /><Skeleton className="h-4 w-72" /></div>
      <Skeleton className="h-9 w-28" />
    </div>
  )
}

export function CardGridLoading({ cards = 6 }: { cards?: number }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-busy="true">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-lg border bg-card">
          <Skeleton className="h-36 w-full rounded-none" />
          <div className="p-4"><Skeleton className="h-5 w-2/3" /><Skeleton className="mt-3 h-3 w-full" /><Skeleton className="mt-2 h-3 w-4/5" /><Skeleton className="mt-5 h-2 w-full" /><div className="mt-4 flex justify-between"><div className="flex -space-x-2">{Array.from({ length: 3 }).map((__, avatarIndex) => <Skeleton key={avatarIndex} className="size-7 rounded-full border-2 border-card" />)}</div><Skeleton className="h-3 w-24" /></div></div>
        </div>
      ))}
    </div>
  )
}

export function TableLoading({ rows = 8, columns = 6 }: { rows?: number; columns?: number }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card" aria-busy="true">
      <div className="grid border-b px-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(100px, 1fr))` }}>
        {Array.from({ length: columns }).map((_, index) => <Skeleton key={index} className="my-4 h-3 w-20" />)}
      </div>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="grid items-center border-b px-4 last:border-b-0" style={{ gridTemplateColumns: `repeat(${columns}, minmax(100px, 1fr))` }}>
          {Array.from({ length: columns }).map((__, columnIndex) => <Skeleton key={columnIndex} className="my-4 h-4 w-3/4" />)}
        </div>
      ))}
    </div>
  )
}

export function CalendarLoading() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]" aria-busy="true">
      <div className="overflow-hidden rounded-lg border bg-card"><Skeleton className="h-14 w-full rounded-none" /><div className="grid grid-cols-7">{Array.from({ length: 35 }).map((_, index) => <Skeleton key={index} className="h-24 rounded-none border-b border-r" />)}</div></div>
      <div className="rounded-lg border bg-card p-5"><Skeleton className="h-5 w-40" />{Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="mt-4 h-16 w-full" />)}</div>
    </div>
  )
}
