import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { AuthShell } from "@/components/auth-shell"
import { LoginForm } from "@/components/login-form"

async function SignInContent() {
  const { isAuthenticated } = await auth()
  if (isAuthenticated) redirect("/dashboard")

  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={<main aria-busy="true" className="min-h-svh bg-background" />}>
      <SignInContent />
    </Suspense>
  )
}
