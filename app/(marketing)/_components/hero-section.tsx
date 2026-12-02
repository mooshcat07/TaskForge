import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  Command,
  FolderKanban,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type PreviewTask = {
  title: string;
  label: string;
  color: "blue" | "amber" | "slate";
  initials: string;
};

const tasks: PreviewTask[] = [
  { title: "Finalize homepage direction", label: "Design", color: "blue", initials: "AM" },
  { title: "Review launch checklist", label: "In progress", color: "amber", initials: "JL" },
  { title: "Connect analytics events", label: "Engineering", color: "slate", initials: "RK" },
];

function TaskRow({ title, label, color, initials }: PreviewTask) {
  const badgeStyles = {
    blue: "bg-blue-50 text-blue-800 ring-blue-200/70",
    amber: "bg-amber-50 text-amber-700 ring-amber-200/70",
    slate: "bg-slate-50 text-slate-700 ring-slate-200/70",
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 border-b border-slate-100 py-3 last:border-0">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex size-[17px] shrink-0 items-center justify-center rounded-[5px] border border-slate-300 text-transparent">
          <Check className="size-3" />
        </span>
        <span className="truncate text-[11px] font-medium text-slate-700 sm:text-xs">{title}</span>
      </div>
      <Badge className={`hidden h-[21px] rounded-md px-2 text-[9px] font-medium ring-1 sm:inline-flex ${badgeStyles[color]}`}>
        {label}
      </Badge>
      <Avatar size="sm" className="size-[22px]">
        <AvatarFallback className="bg-slate-100 text-[8px] font-semibold text-slate-600">{initials}</AvatarFallback>
      </Avatar>
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="relative mx-auto mt-16 w-full max-w-[1080px] px-1 sm:mt-[72px] sm:px-4">
      <div className="absolute -inset-x-10 top-8 -z-10 h-3/4 rounded-full bg-blue-200/35 blur-[90px]" />
      <div className="overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-[0_36px_100px_-42px_rgba(47,39,83,0.28),0_8px_24px_-12px_rgba(15,23,42,0.18)] sm:rounded-[22px]">
        <div className="flex h-[54px] items-center justify-between border-b border-slate-100 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-lg bg-blue-700 text-white">
              <Command className="size-3.5" />
            </span>
            <span className="text-[12px] font-semibold tracking-tight text-slate-800">TaskForge</span>
            <span className="hidden text-slate-300 sm:block">/</span>
            <span className="hidden text-[11px] text-slate-500 sm:block">Studio North</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <Search className="size-4" />
            <Bell className="size-4" />
            <Avatar size="sm" className="size-7">
              <AvatarFallback className="bg-blue-100 text-[9px] font-semibold text-blue-800">AM</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="grid min-h-[390px] grid-cols-[148px_minmax(0,1fr)] sm:grid-cols-[205px_minmax(0,1fr)]">
          <aside className="border-r border-slate-100 bg-slate-50/65 p-3 sm:p-4">
            <div className="mb-6 flex items-center justify-between px-1">
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">Workspace</span>
              <Plus className="size-3.5 text-slate-400" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 rounded-lg bg-blue-100/80 px-2.5 py-2 text-[10px] font-semibold text-blue-800 sm:text-[11px]">
                <FolderKanban className="size-3.5" /> Overview
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-medium text-slate-500 sm:text-[11px]">
                <CalendarDays className="size-3.5" /> My tasks
              </div>
            </div>
            <div className="mb-2 mt-7 flex items-center justify-between px-1">
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">Projects</span>
              <Plus className="size-3 text-slate-400" />
            </div>
            <div className="space-y-1 text-[10px] font-medium text-slate-600 sm:text-[11px]">
              <div className="flex items-center gap-2 rounded-lg bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(15,23,42,.04)]">
                <span className="size-2 rounded-[3px] bg-blue-700" /> Website refresh
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-2">
                <span className="size-2 rounded-[3px] bg-sky-500" /> Mobile app
              </div>
              <div className="flex items-center gap-2 rounded-lg px-2.5 py-2">
                <span className="size-2 rounded-[3px] bg-amber-500" /> Brand system
              </div>
            </div>
            <div className="mt-8 hidden rounded-xl border border-slate-200/80 bg-white p-3 sm:block">
              <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-700">
                <Sparkles className="size-3.5 text-blue-600" /> Team pulse
              </div>
              <p className="mt-1.5 text-[9px] leading-4 text-slate-400">Your team is right on track this week.</p>
            </div>
          </aside>
          <div className="min-w-0 p-4 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-1.5 text-[9px] font-medium text-slate-400">Projects <span className="px-1">/</span> Website refresh</div>
                <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-xl">Website refresh</h2>
                <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">A fresh home for everything we do.</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden -space-x-2 sm:flex">
                  {["AM", "JL", "RK"].map((person, index) => (
                    <Avatar key={person} size="sm" className="ring-2 ring-white">
                      <AvatarFallback className={`text-[8px] font-semibold ${index === 0 ? "bg-rose-100 text-rose-700" : index === 1 ? "bg-sky-100 text-sky-700" : "bg-amber-100 text-amber-700"}`}>{person}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <Button size="sm" className="h-8 rounded-lg bg-blue-700 px-2.5 text-[10px] text-white hover:bg-blue-800 sm:px-3 sm:text-xs">
                  <Plus className="size-3.5" /> Add task
                </Button>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:mt-7 sm:grid-cols-[1.35fr_.8fr]">
              <div className="rounded-xl border border-slate-200/80 p-3.5 sm:p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">Project progress</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">68<span className="text-sm text-slate-400">%</span></p>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <ArrowDown className="size-4 rotate-[-45deg]" />
                  </div>
                </div>
                <Progress value={68} className="mt-3 gap-0 [&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-slate-100 [&_[data-slot=progress-indicator]]:rounded-full [&_[data-slot=progress-indicator]]:bg-blue-700" />
                <div className="mt-2 flex justify-between text-[9px] text-slate-400">
                  <span>17 of 25 tasks completed</span><span>Due Jun 28</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 sm:p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">This week</p>
                  <MoreHorizontal className="size-4 text-slate-400" />
                </div>
                <div className="mt-3 flex items-end gap-1.5">
                  {[34, 52, 42, 76, 58, 88, 66, 94, 70, 82, 55, 74].map((height, index) => (
                    <span key={index} className={`w-full rounded-t-[3px] ${index === 7 ? "bg-blue-700" : "bg-blue-200"}`} style={{ height: `${height * 0.34}px` }} />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-xl border border-slate-200/80 px-3.5 sm:mt-5 sm:px-4">
              <div className="flex items-center justify-between border-b border-slate-100 py-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-[11px] font-semibold text-slate-800 sm:text-xs">Up next</h3>
                  <Badge variant="secondary" className="h-5 rounded-md bg-slate-100 px-1.5 text-[9px] text-slate-500">3</Badge>
                </div>
                <button type="button" className="flex items-center gap-1 text-[9px] font-medium text-slate-400">All tasks <ChevronDown className="size-3" /></button>
              </div>
              {tasks.map((task) => <TaskRow key={task.title} {...task} />)}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 right-4 hidden items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 shadow-lg shadow-slate-900/5 sm:flex">
        <span className="flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check className="size-3.5" /></span>
        <span className="text-[10px] font-medium text-slate-600">All caught up. Nice work!</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-[72px] sm:px-[5%] sm:pb-28 sm:pt-24 lg:px-[15%]">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(237,233,254,0.64),transparent_65%)]" />
      <div className="mx-auto max-w-4xl text-center">
        <Badge variant="outline" className="h-auto gap-2 rounded-full border-blue-200 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-blue-800 shadow-sm shadow-blue-950/[0.03]">
          <span className="size-1.5 rounded-full bg-blue-700" />
          Introducing TaskForge 1.0 <span className="text-blue-300">—</span> Work smarter, together.
        </Badge>
        <h1 className="mx-auto mt-7 max-w-[800px] text-[clamp(3.2rem,8vw,5.75rem)] font-semibold leading-[0.99] tracking-[-0.075em] text-slate-950">
          Your team&apos;s work.
          <br />
          Finally, <span className="text-blue-700">in sync.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[570px] text-[15px] leading-7 text-slate-500 sm:text-[17px] sm:leading-8">
          Plan projects, organize tasks, and bring your team together in one focused workspace. Less chaos, more meaningful progress.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            render={<Link href="/sign-up" />}
            nativeButton={false}
            className="h-12 w-full rounded-xl bg-blue-700 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 sm:w-auto"
          >
            Get started — free <ArrowRight className="ml-1 size-4" />
          </Button>
          <Button
            render={<Link href="#features" />}
            nativeButton={false}
            variant="outline"
            className="h-12 w-full rounded-xl border-slate-200 bg-white/80 px-6 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-white sm:w-auto"
          >
            Explore features
          </Button>
        </div>
        <p className="mt-5 text-[11px] font-medium tracking-wide text-slate-400">
          Built for teams that love getting things done.
        </p>
      </div>
      <ProductPreview />
    </section>
  );
}
