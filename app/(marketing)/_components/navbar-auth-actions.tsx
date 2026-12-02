"use client"

import { useAuth } from "@clerk/nextjs"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SheetClose } from "@/components/ui/sheet"

type NavbarAuthActionsProps = {
  mobile?: boolean
}

export function NavbarAuthActions({ mobile = false }: NavbarAuthActionsProps) {
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) {
    return (
      <div
        aria-hidden="true"
        className={mobile ? "h-11 w-full animate-pulse rounded-xl bg-neutral-100" : "h-10 w-32 animate-pulse rounded-xl bg-neutral-100"}
      />
    )
  }

  if (mobile) {
    return (
      <div className="flex flex-col gap-3">
        {isSignedIn ? (
          <SheetClose
            nativeButton={false}
            render={
              <Link
                href="/dashboard"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-black px-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Dashboard <ArrowUpRight className="ml-1 size-4" />
              </Link>
            }
          />
        ) : (
          <>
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
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-black px-4 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  Get started <ArrowUpRight className="ml-1 size-4" />
                </Link>
              }
            />
          </>
        )}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {isSignedIn ? (
        <Link
          href="/dashboard"
          className="inline-flex h-10 items-center rounded-xl bg-black px-4 text-[12px] font-semibold text-white shadow-sm shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-neutral-800"
        >
          Dashboard <ArrowUpRight className="ml-1 size-3.5" />
        </Link>
      ) : (
        <>
          <Link
            href="/sign-in"
            className="rounded-lg px-3 py-2 text-[12px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex h-10 items-center rounded-xl bg-black px-4 text-[12px] font-semibold text-white shadow-sm shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-neutral-800"
          >
            Get started <ArrowUpRight className="ml-1 size-3.5" />
          </Link>
        </>
      )}
    </div>
  )
}
