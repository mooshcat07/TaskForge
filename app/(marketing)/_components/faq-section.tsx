"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const questions = [
  {
    question: "What is TaskForge?",
    answer: "TaskForge is a focused project and team management workspace for planning projects, organizing tasks, and keeping everyone moving in the same direction.",
  },
  {
    question: "Is TaskForge free to use?",
    answer: "Yes. The Free plan includes up to three projects, basic task management, a personal workspace, and progress tracking.",
  },
  {
    question: "Can I collaborate with my team?",
    answer: "Absolutely. The Team plan is designed for shared workspaces, project updates, and keeping collaborators aligned.",
  },
  {
    question: "Can I assign tasks to other members?",
    answer: "Yes. Team workspaces can assign tasks to members so ownership and next steps stay clear.",
  },
  {
    question: "Can I track project progress?",
    answer: "Each project includes a clear progress overview to help your team understand what is complete and what still needs attention.",
  },
  {
    question: "Do I need technical knowledge to use TaskForge?",
    answer: "Not at all. TaskForge is designed to feel straightforward from the first project, with no setup or technical expertise required.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-slate-100 bg-slate-50/60 px-5 py-20 sm:px-[5%] sm:py-24 lg:px-[15%]">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700">Good to know</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] text-slate-950 sm:text-[40px]">A few things you might be wondering.</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-500">Still curious? We&apos;re happy to help you find your footing.</p>
          <a href="mailto:hello@taskforge.app" className="mt-5 inline-flex text-sm font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors hover:text-blue-900">Talk to our team</a>
        </div>
        <Accordion className="divide-y divide-slate-200 border-y border-slate-200" defaultValue={["what-is-taskforge"]}>
          {questions.map(({ question, answer }, index) => (
            <AccordionItem key={question} value={index === 0 ? "what-is-taskforge" : `question-${index}`}>
              <AccordionTrigger className="py-5 text-[13px] font-semibold text-slate-800 hover:no-underline">{question}</AccordionTrigger>
              <AccordionContent className="text-[13px] leading-6 text-slate-500">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
