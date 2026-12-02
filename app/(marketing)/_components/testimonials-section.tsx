import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const samples = [
  {
    quote: "“The best part is how quickly everyone can see what needs attention. Our planning feels lighter already.”",
    name: "Avery Morgan",
    role: "Product lead · Sample Studio",
    initials: "AM",
    color: "bg-blue-100 text-blue-800",
  },
  {
    quote: "“It gives our little team just enough structure to keep moving, without making the work feel like work.”",
    name: "Jordan Lee",
    role: "Creative director · Northstar Lab",
    initials: "JL",
    color: "bg-rose-100 text-rose-700",
  },
  {
    quote: "“Finally, one place where project updates and the next small step are both easy to find.”",
    name: "Riley Kim",
    role: "Founder · Fieldnotes Co.",
    initials: "RK",
    color: "bg-sky-100 text-sky-700",
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-y border-slate-100 bg-slate-50/70 px-5 py-20 sm:px-[5%] sm:py-24 lg:px-[15%]">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">A little more in sync</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-[40px]">Made for the way teams really work.</h2>
          <p className="mt-3 text-xs text-slate-400">Sample testimonials — fictional people and organizations for demonstration only.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {samples.map((sample) => (
            <Card key={sample.name} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,.025)] sm:p-6">
              <CardContent className="gap-0 px-0">
                <div className="flex items-center gap-1 text-amber-400" aria-label="Sample five-star rating">
                  {[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-3 fill-current" />)}
                </div>
                <Quote className="mt-5 size-5 text-blue-200" />
                <blockquote className="mt-2 min-h-[86px] text-[14px] leading-6 text-slate-600">{sample.quote}</blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <Avatar>
                    <AvatarFallback className={`text-[10px] font-semibold ${sample.color}`}>{sample.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">{sample.name}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{sample.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
