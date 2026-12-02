import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading dashboard"
      className="flex min-h-svh w-full flex-col gap-6 p-4 sm:p-6"
    >
      <div className="flex items-center gap-3 border-b pb-4">
        <Skeleton className="size-8 rounded-md" />
        <Skeleton className="h-4 w-28" />
      </div>
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
        <div className="space-y-2">
          <Skeleton className="h-6 w-52" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full" />
      </section>
      <div className="space-y-4" aria-hidden="true">
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
      </div>
      <span className="sr-only" role="status">
        Loading your dashboard
      </span>
    </main>
  )
}
