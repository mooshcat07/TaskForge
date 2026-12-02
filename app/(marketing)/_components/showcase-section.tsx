import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDot,
  Command,
  Ellipsis,
  Filter,
  Search,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const boardTasks = [
  { name: "Map the first-time user journey", status: "In progress", color: "amber", person: "AM" },
  { name: "Explore new visual direction", status: "In review", color: "blue", person: "JL" },
  { name: "Document component patterns", status: "To do", color: "slate", person: "RK" },
];

const projectProgress = [
  { name: "Product launch", value: "78%", progress: 78, indicatorClass: "[&_[data-slot=progress-indicator]]:bg-blue-700" },
  { name: "Brand refresh", value: "54%", progress: 54, indicatorClass: "[&_[data-slot=progress-indicator]]:bg-blue-500" },
  { name: "Mobile experience", value: "32%", progress: 32, indicatorClass: "[&_[data-slot=progress-indicator]]:bg-amber-500" },
];

export function ShowcaseSection() {
  return (
    <section className="px-5 py-20 sm:px-[5%] sm:py-28 lg:px-[15%]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.84fr_1.16fr] lg:gap-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">One clear view</p>
          <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-[1.15] tracking-[-0.055em] text-slate-950 sm:text-[42px]">See the bigger picture. Handle the details.</h2>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-slate-500">TaskForge gives you a clear overview of your projects while keeping everyday tasks organized and accessible.</p>
          <ul className="mt-7 space-y-4">
            {[
              "Know what's happening across your projects.",
              "See which tasks need attention.",
              "Keep deadlines and responsibilities visible.",
            ].map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-[13px] leading-6 text-slate-600">
                <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800"><Check className="size-3" /></span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-0 shadow-[0_24px_70px_-38px_rgba(15,23,42,.23)]">
          <div className="flex h-[50px] items-center justify-between border-b border-slate-100 px-4 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="flex size-6 items-center justify-center rounded-md bg-blue-700 text-white"><Command className="size-3" /></span>
              <span className="text-[11px] font-semibold text-slate-700">Studio North</span>
              <span className="text-slate-300">/</span>
              <span className="text-[10px] text-slate-500">Projects</span>
            </div>
            <div className="flex items-center gap-3 text-slate-400"><Search className="size-3.5" /><Ellipsis className="size-4" /></div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-[1.05fr_.95fr] sm:p-5">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400">Active projects</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">08</p>
                </div>
                <div className="flex size-8 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm"><ArrowUpRight className="size-4" /></div>
              </div>
              <div className="mt-5 space-y-3">
                {projectProgress.map(({ name, value, indicatorClass, progress }) => (
                  <div key={name}>
                    <div className="mb-1.5 flex justify-between text-[9px]">
                      <span className="font-medium text-slate-600">{name}</span><span className="text-slate-400">{value}</span>
                    </div>
                    <Progress value={progress} className={`gap-0 [&_[data-slot=progress-track]]:h-1 [&_[data-slot=progress-track]]:bg-slate-200/80 [&_[data-slot=progress-indicator]]:rounded-full ${indicatorClass}`} />
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3">
                <span className="text-[9px] font-medium text-slate-400">Updated just now</span>
                <span className="flex -space-x-1.5">
                  {["AM", "JL", "RK"].map((person, index) => (
                    <Avatar key={person} size="sm" className="size-5 ring-2 ring-slate-50">
                      <AvatarFallback className={`text-[7px] font-semibold ${index === 0 ? "bg-blue-100 text-blue-800" : index === 1 ? "bg-rose-100 text-rose-700" : "bg-sky-100 text-sky-700"}`}>{person}</AvatarFallback>
                    </Avatar>
                  ))}
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400">Task overview</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">Design system</p>
                </div>
                <button type="button" aria-label="Filter tasks" className="flex size-7 items-center justify-center rounded-md border border-slate-200 text-slate-400"><Filter className="size-3" /></button>
              </div>
              <div className="mt-4 flex gap-2">
                <Badge variant="secondary" className="h-5 rounded-md bg-blue-50 px-1.5 text-[8px] font-medium text-blue-800">In progress <ChevronDown className="ml-1 size-2.5" /></Badge>
                <Badge variant="outline" className="h-5 rounded-md px-1.5 text-[8px] text-slate-500">Priority</Badge>
              </div>
              <div className="mt-3">
                {boardTasks.map((task) => (
                  <div key={task.name} className="border-b border-slate-100 py-3 last:border-0">
                    <div className="flex items-start gap-2">
                      <CircleDot className={`mt-0.5 size-3 shrink-0 ${task.color === "amber" ? "text-amber-500" : task.color === "blue" ? "text-blue-700" : "text-slate-300"}`} />
                      <span className="min-w-0 flex-1 text-[9px] leading-4 text-slate-600">{task.name}</span>
                      <Avatar size="sm" className="size-5">
                        <AvatarFallback className="bg-slate-100 text-[7px] font-semibold text-slate-600">{task.person}</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="ml-5 mt-1 flex items-center gap-1 text-[8px] text-slate-400">
                      <CalendarDays className="size-2.5" /> Jun 24 <span className="mx-1">·</span>{task.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
