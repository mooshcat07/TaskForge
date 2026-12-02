import {
  Activity,
  ArrowUpRight,
  CheckCheck,
  CircleDot,
  FolderKanban,
  Layers3,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: FolderKanban,
    title: "Project management",
    description: "Organize projects, set deadlines and keep everyone aligned.",
    tint: "bg-blue-50 text-blue-700 ring-blue-100",
    visual: "project",
  },
  {
    icon: CheckCheck,
    title: "Task tracking",
    description: "Break projects into manageable tasks and track progress.",
    tint: "bg-sky-50 text-sky-700 ring-sky-100",
    visual: "tasks",
  },
  {
    icon: MessageCircle,
    title: "Team collaboration",
    description: "Keep your team connected with shared workspaces and task discussions.",
    tint: "bg-rose-50 text-rose-700 ring-rose-100",
    visual: "collaboration",
  },
  {
    icon: Sparkles,
    title: "Smart priorities",
    description: "Focus on what matters most with clear task priorities.",
    tint: "bg-amber-50 text-amber-700 ring-amber-100",
    visual: "priorities",
  },
  {
    icon: Activity,
    title: "Progress insights",
    description: "Understand project progress through simple visual analytics.",
    tint: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    visual: "insights",
  },
  {
    icon: Layers3,
    title: "Organized workflows",
    description: "Keep your projects structured from planning to completion.",
    tint: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    visual: "workflow",
  },
];

function FeatureVisual({ type }: { type: string }) {
  if (type === "project") {
    return (
      <div className="mt-5 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-800"><FolderKanban className="size-4" /></div>
        <div className="min-w-0 flex-1">
          <div className="h-2 w-24 rounded-full bg-slate-200" />
          <div className="mt-2 h-1.5 w-16 rounded-full bg-slate-100" />
        </div>
        <ArrowUpRight className="size-4 text-slate-300" />
      </div>
    );
  }
  if (type === "tasks") {
    return (
      <div className="mt-5 space-y-2">
        {[true, false, false].map((done, index) => (
          <div key={index} className="flex items-center gap-2.5">
            <span className={`flex size-4 items-center justify-center rounded-[5px] ${done ? "bg-blue-500 text-white" : "border border-slate-200 text-transparent"}`}>
              <CheckCheck className="size-2.5" />
            </span>
            <span className={`h-1.5 rounded-full ${index === 0 ? "w-28" : "w-20"} ${done ? "bg-slate-200" : "bg-slate-100"}`} />
          </div>
        ))}
      </div>
    );
  }
  if (type === "collaboration") {
    return (
      <div className="mt-5 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-full bg-rose-100 text-[9px] font-semibold text-rose-700">AM</span>
        <span className="rounded-xl rounded-bl-sm bg-slate-100 px-3 py-2 text-[9px] text-slate-500">On it — sharing an update soon.</span>
      </div>
    );
  }
  if (type === "priorities") {
    return (
      <div className="mt-5 flex items-center gap-2">
        <CircleDot className="size-4 text-amber-500" />
        <span className="h-1.5 w-24 rounded-full bg-slate-200" />
        <span className="rounded-full bg-amber-50 px-2 py-1 text-[8px] font-semibold text-amber-700">High priority</span>
      </div>
    );
  }
  if (type === "insights") {
    return (
      <div className="mt-5 flex h-11 items-end gap-1.5">
        {[25, 45, 33, 72, 50, 90, 63, 78].map((height, index) => (
          <span key={index} className={`w-3 rounded-t-sm ${index === 5 ? "bg-emerald-500" : "bg-emerald-200"}`} style={{ height: `${height}%` }} />
        ))}
        <span className="ml-2 self-center text-[10px] font-semibold text-emerald-700">+24%</span>
      </div>
    );
  }
  return (
    <div className="mt-5 flex items-center gap-2">
      <span className="rounded-md bg-indigo-50 px-2 py-1.5 text-[9px] font-medium text-indigo-700">Plan</span>
      <span className="h-px flex-1 bg-indigo-200" />
      <span className="rounded-md bg-indigo-50 px-2 py-1.5 text-[9px] font-medium text-indigo-700">Build</span>
      <span className="h-px flex-1 bg-indigo-200" />
      <span className="rounded-md bg-indigo-600 px-2 py-1.5 text-[9px] font-medium text-white">Ship</span>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 px-5 py-20 sm:px-[5%] sm:py-28 lg:px-[15%]">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">Made for momentum</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-[42px]">Everything you need. Nothing you don&apos;t.</h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-500">Powerful tools that help your team stay organized without getting in the way.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description, tint, visual }) => (
            <Card key={title} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_rgba(15,23,42,.025)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_36px_-18px_rgba(29,78,216,.18)] sm:p-5">
              <CardContent className="gap-0 px-0">
                <span className={`flex size-10 items-center justify-center rounded-xl ring-1 ${tint}`}><Icon className="size-[18px]" strokeWidth={1.8} /></span>
                <h3 className="mt-4 text-[15px] font-semibold tracking-[-0.025em] text-slate-900">{title}</h3>
                <p className="mt-1.5 min-h-[42px] text-[13px] leading-[1.7] text-slate-500">{description}</p>
                <FeatureVisual type={visual} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
