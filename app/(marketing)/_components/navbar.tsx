import Link from "next/link";
import { ArrowUpRight, Command, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function Brand() {
  return (
    <Link
      href="#top"
      className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/40"
      aria-label="TaskForge home"
    >
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm shadow-slate-950/15">
        <Command className="size-[17px]" strokeWidth={2.2} />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-blue-700" />
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.055em] text-slate-950">
        Task<span className="text-slate-500">Forge</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/75 bg-white/90 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="flex h-[72px] w-full items-center justify-between px-5 sm:px-[5%] lg:px-[15%]"
      >
        <Brand />
        <div className="hidden items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 shadow-[0_1px_2px_rgba(15,23,42,.03)] lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[12px] font-medium text-slate-500 transition-all hover:bg-white hover:text-slate-950 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/30"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/sign-in"
            className="rounded-lg px-3 py-2 text-[12px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/30"
          >
            Sign in
          </Link>
          <Button
            render={<Link href="/sign-up" />}
            nativeButton={false}
            className="h-10 rounded-xl bg-blue-700 px-4 text-[12px] font-semibold text-white shadow-sm shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800"
          >
            Get started <ArrowUpRight className="ml-1 size-3.5" />
          </Button>
        </div>
        <Sheet>
          <SheetTrigger
            className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/30 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(88vw,360px)] gap-0 border-slate-200 bg-white">
            <SheetHeader className="border-b border-slate-100 px-5 py-5">
              <SheetTitle><Brand /></SheetTitle>
              <SheetDescription className="sr-only">
                Explore TaskForge and find the section you need.
              </SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-1 px-5 py-6">
              {links.map((link) => (
                <SheetClose
                  key={link.href}
                  nativeButton={false}
                  render={
                    <a
                      href={link.href}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700/30"
                    >
                      {link.label}
                    </a>
                  }
                />
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3 border-t border-slate-100 p-5">
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/sign-in"
                    className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Sign in
                  </Link>
                }
              />
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/sign-up"
                    className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-slate-950 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800"
                  >
                    Get started <ArrowUpRight className="ml-1 size-4" />
                  </Link>
                }
              />
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
