"use client"

import { useSignUp } from "@clerk/nextjs"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function SignUpForm() {
  const { signUp, errors, fetchStatus } = useSignUp()
  const router = useRouter()
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const isFetching = fetchStatus === "fetching"

  async function finalizeSignUp() {
    await signUp.finalize({
      navigate: ({ session, decorateUrl }) => {
        const destination = session?.currentTask
          ? `/sign-up/tasks/${session.currentTask.key}`
          : "/dashboard"
        const url = decorateUrl(destination)
        if (url.startsWith("http")) {
          window.location.href = url
        } else {
          router.push(url)
        }
      },
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)
    const formData = new FormData(event.currentTarget)

    try {
      const { error } = await signUp.password({
        emailAddress: String(formData.get("email")),
        password: String(formData.get("password")),
      })

      if (error) {
        setFormError(error.message)
      } else if (signUp.status === "complete") {
        await finalizeSignUp()
      } else if (signUp.unverifiedFields.includes("email_address")) {
        const result = await signUp.verifications.sendEmailCode()
        if (result.error) {
          setFormError(result.error.message)
        } else {
          setIsVerifyingEmail(true)
        }
      } else {
        setFormError(
          "Your Clerk sign-up settings require additional information. Update the required fields in Clerk and try again.",
        )
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      )
    }
  }

  async function handleVerify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)
    const formData = new FormData(event.currentTarget)

    try {
      const { error } = await signUp.verifications.verifyEmailCode({
        code: String(formData.get("code")),
      })
      if (error) {
        setFormError(error.message)
      } else if (signUp.status === "complete") {
        await finalizeSignUp()
      } else {
        setFormError(
          "Your Clerk sign-up settings require additional information before your account can be created.",
        )
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Email verification could not be completed.",
      )
    }
  }

  async function handleGoogleSignUp() {
    setFormError(null)
    try {
      const { error } = await signUp.sso({
        strategy: "oauth_google",
        redirectUrl: "/dashboard",
        redirectCallbackUrl: "/sso-callback",
      })
      if (error) setFormError(error.message)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Google sign-up could not be started.",
      )
    }
  }

  async function resendVerificationCode() {
    setFormError(null)
    try {
      const { error } = await signUp.verifications.sendEmailCode()
      if (error) setFormError(error.message)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Could not resend the verification code.",
      )
    }
  }

  return (
    <FieldGroup>
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">
          {isVerifyingEmail ? "Check your email" : "Create your account"}
        </h1>
        <p className="text-sm text-balance text-muted-foreground">
          {isVerifyingEmail
            ? `Enter the verification code sent to ${signUp.emailAddress}.`
            : "Start organizing your work with TaskForge."}
        </p>
      </div>
      {isVerifyingEmail ? (
        <form className="flex flex-col gap-4" onSubmit={handleVerify}>
          <Field>
            <FieldLabel htmlFor="code">Email verification code</FieldLabel>
            <Input
              id="code"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
            />
          </Field>
          {formError && <FieldError>{formError}</FieldError>}
          <Button type="submit" disabled={isFetching}>
            {isFetching ? "Verifying..." : "Verify email"}
          </Button>
          <FieldDescription className="text-center">
            Didn&apos;t receive a code?{" "}
            <button
              type="button"
              className="underline underline-offset-4"
              onClick={resendVerificationCode}
              disabled={isFetching}
            >
              Resend code
            </button>
          </FieldDescription>
        </form>
      ) : (
        <>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors?.fields?.emailAddress)}
                required
              />
              {errors?.fields?.emailAddress?.message && (
                <FieldError>{errors.fields.emailAddress.message}</FieldError>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                aria-invalid={Boolean(errors?.fields?.password)}
                required
              />
              {errors?.fields?.password?.message && (
                <FieldError>{errors.fields.password.message}</FieldError>
              )}
            </Field>
            {formError && <FieldError>{formError}</FieldError>}
            <Button type="submit" disabled={isFetching}>
              {isFetching ? "Creating account..." : "Create account"}
            </Button>
          </form>
          <FieldSeparator>Or continue with</FieldSeparator>
          <Button
            variant="outline"
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isFetching}
          >
            <GoogleIcon />
            Continue with Google
          </Button>
          <FieldDescription className="text-center">
            Already have an account?{" "}
            <Link href="/sign-in" className="underline underline-offset-4">
              Sign in
            </Link>
          </FieldDescription>
        </>
      )}
    </FieldGroup>
  )
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.53H2.16v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.85 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.16a11 11 0 0 0 0 9.9l3.69-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.36c1.62 0 3.07.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0a11 11 0 0 0-9.84 7.05l3.69 2.84C6.72 7.29 9.14 4.36 12 4.36Z"
      />
    </svg>
  )
}
