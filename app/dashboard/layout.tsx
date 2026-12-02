"use client"

import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { usePathname } from "next/navigation"
import {
  Activity,
  CalendarDays,
  CheckSquare2,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
  Menu,
  Plus,
  Search,
  Bell,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { currentUser, projects } from "@/lib/mock-data"

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "My Tasks", href: "/dashboard/tasks", icon: CheckSquare2 },
  { label: "Calendar", href: "/dashboard/calendar", icon: CalendarDays },
  { label: "Team", href: "/dashboard/team", icon: Users },
  { label: "Activity", href: "/dashboard/activity", icon: Activity },
]

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === href
  return pathname.startsWith(href)
}

function IconNav({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()
  return (
    <nav className={mobile ? "grid grid-cols-2 gap-2" : "flex h-full flex-col items-center"}>
      {!mobile && (
        <Link href="/dashboard" aria-label="TaskForge overview" className="mt-4 mb-5 flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
          <span className="text-xs font-bold">TF</span>
        </Link>
      )}
      <div className={mobile ? "contents" : "flex flex-1 flex-col gap-2"}>
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(pathname, item.href)
          return (
            <Tooltip key={item.href}>
              <TooltipTrigger render={
                <Link href={item.href} className={mobile ? `flex items-center gap-3 rounded-md px-3 py-2 text-xs ${active ? "bg-muted font-medium" : "hover:bg-muted"}` : `flex size-9 items-center justify-center rounded-md transition-colors ${active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`} aria-label={item.label}>
                  <Icon className="size-4" />
                  {mobile && <span>{item.label}</span>}
                </Link>
              } />
              {!mobile && <TooltipContent side="right">{item.label}</TooltipContent>}
            </Tooltip>
          )
        })}
      </div>
      {!mobile && (
        <>
          <Tooltip>
            <TooltipTrigger render={<Link href="/dashboard/settings" aria-label="Settings" className={`mb-2 flex size-9 items-center justify-center rounded-md ${pathname.startsWith("/dashboard/settings") ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}><Settings className="size-4" /></Link>} />
            <TooltipContent side="right">Settings</TooltipContent>
          </Tooltip>
          <Avatar className="mb-4 size-8">
            <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
        </>
      )}
    </nav>
  )
}

function SecondaryNav() {
  const pathname = usePathname()
  let title = "Workspace"
  let links: { label: string; href: string }[] = [
    { label: "Overview", href: "/dashboard" },
  ]

  if (pathname.startsWith("/dashboard/projects")) {
    title = "Projects"
    links = [
      { label: "All Projects", href: "/dashboard/projects" },
      { label: "Active", href: "/dashboard/projects?status=Active" },
      { label: "Completed", href: "/dashboard/projects?status=Completed" },
      { label: "Archived", href: "/dashboard/projects?status=Archived" },
    ]
  } else if (pathname.startsWith("/dashboard/tasks")) {
    title = "Tasks"
    links = [
      { label: "All Tasks", href: "/dashboard/tasks" },
      { label: "Today", href: "/dashboard/tasks?filter=today" },
      { label: "Upcoming", href: "/dashboard/tasks?filter=upcoming" },
      { label: "Overdue", href: "/dashboard/tasks?filter=overdue" },
      { label: "Completed", href: "/dashboard/tasks?filter=completed" },
    ]
  } else if (pathname.startsWith("/dashboard/calendar")) {
    title = "Calendar"
  } else if (pathname.startsWith("/dashboard/team")) {
    title = "Team"
  } else if (pathname.startsWith("/dashboard/activity")) {
    title = "Activity"
  } else if (pathname.startsWith("/dashboard/settings")) {
    title = "Settings"
    links = [
      { label: "Profile", href: "/dashboard/settings" },
      { label: "Preferences", href: "/dashboard/settings?section=preferences" },
      { label: "Appearance", href: "/dashboard/settings?section=appearance" },
      { label: "Account", href: "/dashboard/settings?section=account" },
    ]
  }

  return (
    <aside className="sticky top-0 hidden h-svh w-[260px] shrink-0 self-start overflow-y-auto border-r bg-card lg:block">
      <div className="flex h-16 items-center border-b px-5">
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <div className="p-4">
        {links.map((link) => (
          <Link key={link.label} href={link.href} className="mb-1 flex h-8 items-center rounded-md px-3 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
            {link.label}
          </Link>
        ))}
        {pathname.startsWith("/dashboard/projects") && (
          <>
            <div className="mt-6 mb-2 px-3 text-[11px] font-medium text-muted-foreground">Project shortcuts</div>
            {projects.slice(0, 4).map((project) => (
              <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="mb-1 flex h-8 min-w-0 items-center gap-2 rounded-md px-3 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
                <span className="relative size-6 shrink-0 overflow-hidden rounded border bg-muted">
                  <Image src={project.imageUrl} alt="" fill sizes="24px" className="object-cover" />
                </span>
                <span className="truncate">{project.name}</span>
              </Link>
            ))}
            <Button className="mt-4 w-full text-xs" size="sm"><Plus className="size-3.5" />Create Project</Button>
          </>
        )}
      </div>
    </aside>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#fafafa] text-foreground md:pl-16">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-16 border-r bg-card md:block">
        <Suspense fallback={null}><IconNav /></Suspense>
      </aside>
      <Suspense fallback={<aside className="hidden w-[260px] shrink-0 border-r bg-card lg:block" />}><SecondaryNav /></Suspense>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card/95 px-4 backdrop-blur md:px-6">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation"><Menu className="size-5" /></Button>} />
            <SheetContent side="left" className="w-[280px] p-4">
              <Suspense fallback={null}><IconNav mobile /></Suspense>
            </SheetContent>
          </Sheet>
          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="h-9 pl-9" placeholder="Search TaskForge" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="size-4" /></Button>
            <Avatar className="size-8">
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
