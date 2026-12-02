import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    description: "A little more clarity for your own projects.",
    price: "$0",
    cadence: "forever",
    features: ["Up to 3 projects", "Basic task management", "Personal workspace", "Basic progress tracking"],
    featured: false,
  },
  {
    name: "Team",
    description: "Everything your team needs to do great work.",
    price: "$12",
    cadence: "per member / month",
    features: ["Unlimited projects", "Team collaboration", "Task assignments", "Advanced project insights", "Priority support"],
    featured: true,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-20 sm:px-[5%] sm:py-28 lg:px-[15%]">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">Straightforward by design</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-[42px]">Simple pricing. Room to grow.</h2>
          <p className="mt-4 text-[15px] leading-7 text-slate-500">Start with the essentials. Bring your whole team when you&apos;re ready.</p>
        </div>
        <div className="mx-auto mt-11 grid max-w-[790px] gap-4 md:grid-cols-2">
          {plans.map((plan) => (
            <Card key={plan.name} className={`relative gap-0 rounded-2xl p-5 sm:p-6 ${plan.featured ? "border-blue-300 bg-[linear-gradient(145deg,#fff_55%,#f4f8ff)] shadow-[0_16px_48px_-28px_rgba(29,78,216,.24)] ring-1 ring-blue-100" : "border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,.025)]"}`}>
              {plan.featured && <Badge className="absolute right-5 top-5 rounded-full bg-blue-100 px-2.5 py-1 text-[9px] font-semibold text-blue-800 hover:bg-blue-100">Most popular</Badge>}
              <CardHeader className="gap-0 px-0">
                <CardTitle className="text-base font-semibold text-slate-900">{plan.name}</CardTitle>
                <p className="mt-2 max-w-[260px] text-[12px] leading-5 text-slate-500">{plan.description}</p>
              </CardHeader>
              <CardContent className="gap-0 px-0">
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-[42px] font-semibold leading-none tracking-[-0.07em] text-slate-950">{plan.price}</span>
                  <span className="text-[11px] text-slate-400">{plan.cadence}</span>
                </div>
                <Button
                  render={<Link href="/sign-up" />}
                  nativeButton={false}
                  variant={plan.featured ? "default" : "outline"}
                  className={`mt-5 h-11 w-full rounded-xl text-[13px] font-semibold ${plan.featured ? "bg-blue-700 text-white hover:bg-blue-800" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
                >
                  Get started <ArrowRight className="ml-1 size-3.5" />
                </Button>
                <div className="my-5 border-t border-slate-100" />
                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-[12px] text-slate-600">
                      <span className={`flex size-4 shrink-0 items-center justify-center rounded-full ${plan.featured ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-500"}`}><Check className="size-2.5" /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-5 text-center text-[10px] text-slate-400">Illustrative pricing only. No payment processing is connected.</p>
      </div>
    </section>
  );
}
