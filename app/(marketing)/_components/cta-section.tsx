import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="px-5 py-16 sm:px-[5%] sm:py-20 lg:px-[15%]">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#171525] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-32 size-[360px] rounded-full bg-blue-600/25 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-48 left-1/4 size-[360px] rounded-full bg-sky-500/15 blur-[90px]" />
        <div className="relative mx-auto max-w-2xl">
          <span className="mx-auto flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-blue-200"><Sparkles className="size-5" /></span>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.055em] text-white sm:text-[42px]">Ready to bring your work together?</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-300/75 sm:text-[15px]">Create your workspace, organize your projects and start making progress.</p>
          <Button
            render={<Link href="/sign-up" />}
            nativeButton={false}
            className="mt-8 h-12 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Get started for free <ArrowRight className="ml-1 size-4" />
          </Button>
          <p className="mt-4 text-[10px] text-slate-400">No credit card required to get started.</p>
        </div>
      </div>
    </section>
  );
}
