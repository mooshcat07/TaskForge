import Link from "next/link"
import { GalleryVerticalEndIcon, Layers3Icon, ListTodoIcon } from "lucide-react"

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <main className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEndIcon className="size-4" />
            </span>
            TaskForge
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
      <aside className="relative hidden overflow-hidden bg-muted lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-100 via-neutral-50 to-amber-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800" />
        <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Layers3Icon className="size-4" />
            Your work, in sync
          </div>
          <div className="mx-auto w-full max-w-md space-y-8">
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">
                Make room for meaningful work.
              </p>
              <h2 className="text-4xl font-semibold tracking-tight">
                Plan together.
                <br />
                Make progress.
              </h2>
            </div>
            <div className="space-y-3 rounded-xl border bg-background/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <ListTodoIcon className="size-4 text-muted-foreground" />
                  Product launch
                </div>
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  In progress
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-2/3 rounded-full bg-primary" />
              </div>
              <p className="text-xs text-muted-foreground">
                Keep projects moving, one task at a time.
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            A calmer way to turn plans into done.
          </p>
        </div>
      </aside>
    </div>
  )
}
