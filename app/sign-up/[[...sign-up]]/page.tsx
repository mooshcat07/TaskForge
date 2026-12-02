import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { AuthShell } from "@/components/auth-shell"
import { SignUpForm } from "@/components/sign-up-form"

async function SignUpContent() {
  const { isAuthenticated } = await auth()
  if (isAuthenticated) redirect("/dashboard")

  return (
    <AuthShell>
      <SignUpForm />
    </AuthShell>
  )
}

export default function SignUpPage() {
  return (
    <Suspense fallback={<main aria-busy="true" className="min-h-svh bg-background" />}>
      <SignUpContent />
    </Suspense>
  )
}
