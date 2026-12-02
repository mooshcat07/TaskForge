import Link from "next/link";
import { ArrowUpRight, Command } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Workflow", href: "#workflow" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "mailto:hello@taskforge.app" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-100 px-5 pb-8 pt-12 sm:px-[5%] sm:pt-14 lg:px-[15%]">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_2fr]">
          <div className="max-w-xs">
            <Link href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-[10px] bg-blue-700 text-white"><Command className="size-[17px]" strokeWidth={2.2} /></span>
              <span className="text-[16px] font-semibold tracking-[-0.045em] text-slate-950">TaskForge</span>
            </Link>
            <p className="mt-4 text-[12px] leading-5 text-slate-500">A calmer, clearer way for teams to plan, organize, and make meaningful progress.</p>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-[11px] font-semibold text-slate-800">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="inline-flex items-center gap-1 text-[11px] text-slate-500 transition-colors hover:text-blue-700">
                        {link.label}
                        {(link.href.startsWith("/") && !link.href.startsWith("/#")) ? <ArrowUpRight className="size-3" /> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Separator className="my-8 bg-slate-100" />
        <div className="flex flex-col gap-2 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TaskForge. All rights reserved.</p>
          <p>Made for teams who make things happen.</p>
        </div>
      </div>
    </footer>
  );
}
