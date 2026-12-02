import { ArrowRight, Check, ClipboardList, Flag, FolderPlus } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create a project",
    description: "Bring your goals, deadlines and team into one workspace.",
    icon: FolderPlus,
  },
  {
    number: "02",
    title: "Organize your tasks",
    description: "Assign responsibilities, set priorities and establish deadlines.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Track your progress",
    description: "Monitor progress and keep everyone moving in the right direction.",
    icon: Flag,
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="scroll-mt-24 overflow-hidden border-y border-slate-100 bg-slate-50/70 px-5 py-20 sm:px-[5%] sm:py-24 lg:px-[15%]">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">A calmer way to work</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-[42px]">From scattered ideas to completed work.</h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-500">A simple rhythm that helps good work happen — without another complicated process.</p>
        </div>
        <div className="relative mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-10">
          <div className="absolute left-[13%] right-[13%] top-7 hidden border-t border-dashed border-blue-200 md:block" />
          {steps.map(({ number, title, description, icon: Icon }) => (
            <article key={number} className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-blue-700 shadow-sm shadow-slate-900/[0.03]">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] text-blue-700">{number}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em] text-slate-900">{title}</h3>
              <p className="mt-2 max-w-[290px] text-[13px] leading-6 text-slate-500">{description}</p>
              {number !== "03" && <ArrowRight className="absolute right-0 top-5 hidden size-4 text-blue-300 md:block" />}
            </article>
          ))}
        </div>
        <div className="mt-14 flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:mt-16 sm:p-5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700"><Check className="size-4" /></span>
          <p className="text-[12px] leading-5 text-slate-600 sm:text-[13px]">Good work doesn&apos;t need a complicated system. Just a little clarity, and a team moving together.</p>
        </div>
      </div>
    </section>
  );
}
