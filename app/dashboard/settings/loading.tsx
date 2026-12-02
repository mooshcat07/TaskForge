import { Skeleton } from "@/components/ui/skeleton"
import { PageHeaderLoading } from "../_components/page-loading"

export default function SettingsLoading() {
  return <div aria-busy="true" aria-label="Loading settings" className="mx-auto max-w-[1100px]"><PageHeaderLoading /><div className="grid gap-6 md:grid-cols-[180px_minmax(0,1fr)]"><div className="space-y-2">{Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-9 w-full" />)}</div><div className="rounded-lg border bg-card p-6"><Skeleton className="size-16 rounded-full" /><div className="mt-6 max-w-lg space-y-4">{Array.from({ length: 3 }).map((_, index) => <Skeleton key={index} className="h-10 w-full" />)}</div></div></div></div>
}
