"use client"

import { HandleSSOCallback } from "@clerk/nextjs"
import { useRouter } from "next/navigation"

export default function SSOCallbackPage() {
  const router = useRouter()

  return (
    <HandleSSOCallback
      navigateToApp={({ session, decorateUrl }) => {
        const destination = session?.currentTask
          ? `/sign-in/tasks/${session.currentTask.key}`
          : "/dashboard"
        const url = decorateUrl(destination)
        if (url.startsWith("http")) {
          window.location.href = url
        } else {
          router.push(url)
        }
      }}
      navigateToSignIn={() => router.push("/sign-in")}
      navigateToSignUp={() => router.push("/sign-up")}
    />
  )
}
