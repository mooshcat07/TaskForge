"use client"

import { useSignIn } from "@clerk/nextjs"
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

const mfaStrategies = ["totp", "email_code", "phone_code", "backup_code"] as const
type MfaStrategy = (typeof mfaStrategies)[number]

export function LoginForm() {
  const { signIn, errors, fetchStatus } = useSignIn()
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const [mfaStrategy, setMfaStrategy] = useState<MfaStrategy | null>(null)
  const [mfaCode, setMfaCode] = useState("")
  const isFetching = fetchStatus === "fetching"
  const supportedMfaStrategies = signIn.supportedSecondFactors
    .map(({ strategy }) => strategy)
    .filter((strategy): strategy is MfaStrategy =>
      mfaStrategies.includes(strategy as MfaStrategy),
    )
  const activeMfaStrategy = mfaStrategy ?? supportedMfaStrategies[0] ?? null
  const isMfaStep =
    mfaStrategy !== null ||
    signIn.status === "needs_second_factor" ||
    signIn.status === "needs_client_trust"

  async function finalizeSignIn() {
    await signIn.finalize({
      navigate: ({ session, decorateUrl }) => {
        const destination = session?.currentTask
          ? `/sign-in/tasks/${session.currentTask.key}`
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
      const { error } = await signIn.password({
        emailAddress: String(formData.get("email")),
        password: String(formData.get("password")),
      })

      if (error) {
        setFormError(error.message)
      } else if (signIn.status === "complete") {
        await finalizeSignIn()
      } else if (
        signIn.status === "needs_second_factor" ||
        signIn.status === "needs_client_trust"
      ) {
        const strategy = supportedMfaStrategies[0]
        if (!strategy) {
          setFormError("This account requires a verification method this screen does not support.")
          return
        }
        setMfaStrategy(strategy)
        if (strategy === "email_code") {
          const result = await signIn.mfa.sendEmailCode()
          if (result.error) setFormError(result.error.message)
        } else if (strategy === "phone_code") {
          const result = await signIn.mfa.sendPhoneCode()
          if (result.error) setFormError(result.error.message)
        }
      } else {
        setFormError("Sign-in could not be completed. Check your credentials and try again.")
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      )
    }
  }

  async function handleGoogleSignIn() {
    setFormError(null)
    try {
      const { error } = await signIn.sso({
        strategy: "oauth_google",
        redirectUrl: "/dashboard",
        redirectCallbackUrl: "/sso-callback",
      })
      if (error) setFormError(error.message)
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Google sign-in could not be started.",
      )
    }
  }

  async function handleMfaSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!activeMfaStrategy) {
      setFormError("No supported verification method is available for this account.")
      return
    }
    setFormError(null)

    try {
      const result =
        activeMfaStrategy === "totp"
          ? await signIn.mfa.verifyTOTP({ code: mfaCode })
          : activeMfaStrategy === "email_code"
            ? await signIn.mfa.verifyEmailCode({ code: mfaCode })
            : activeMfaStrategy === "phone_code"
              ? await signIn.mfa.verifyPhoneCode({ code: mfaCode })
              : await signIn.mfa.verifyBackupCode({ code: mfaCode })

      if (result.error) {
        setFormError(result.error.message)
      } else if (signIn.status === "complete") {
        await finalizeSignIn()
      } else {
        setFormError("Verification is not complete. Check the code and try again.")
      }
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Verification could not be completed.",
      )
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {isMfaStep ? "Verify your identity" : "Welcome back"}
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            {isMfaStep
              ? "Enter the verification code to finish signing in."
              : "Sign in to pick up where you left off."}
          </p>
        </div>
        {isMfaStep ? (
          <form className="flex flex-col gap-4" onSubmit={handleMfaSubmit}>
            {supportedMfaStrategies.length > 1 && (
              <Field>
                <FieldLabel htmlFor="mfa-method">Verification method</FieldLabel>
                <select
                  id="mfa-method"
                  className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-sm"
                  value={activeMfaStrategy ?? ""}
                  onChange={async (event) => {
                    const strategy = event.target.value as MfaStrategy
                    setMfaStrategy(strategy)
                    setFormError(null)
                    try {
                      const result =
                        strategy === "email_code"
                          ? await signIn.mfa.sendEmailCode()
                          : strategy === "phone_code"
                            ? await signIn.mfa.sendPhoneCode()
                            : null
                      if (result?.error) setFormError(result.error.message)
                    } catch (error) {
                      setFormError(
                        error instanceof Error
                          ? error.message
                          : "Could not send a verification code.",
                      )
                    }
                  }}
                >
                  {supportedMfaStrategies.map((strategy) => (
                    <option key={strategy} value={strategy}>
                      {strategy === "totp"
                        ? "Authenticator app"
                        : strategy === "email_code"
                          ? "Email code"
                          : strategy === "phone_code"
                            ? "Text message"
                            : "Backup code"}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            {!activeMfaStrategy && (
              <FieldError>
                No supported verification method is available for this account.
              </FieldError>
            )}
            {(activeMfaStrategy === "email_code" ||
              activeMfaStrategy === "phone_code") && (
              <Button
                type="button"
                variant="outline"
                disabled={isFetching}
                onClick={async () => {
                  setFormError(null)
                  try {
                    const result =
                      activeMfaStrategy === "email_code"
                        ? await signIn.mfa.sendEmailCode()
                        : await signIn.mfa.sendPhoneCode()
                    if (result.error) setFormError(result.error.message)
                  } catch (error) {
                    setFormError(
                      error instanceof Error
                        ? error.message
                        : "Could not send a verification code.",
                    )
                  }
                }}
              >
                Send or resend code
              </Button>
            )}
            <Field>
              <FieldLabel htmlFor="mfa-code">Verification code</FieldLabel>
              <Input
                id="mfa-code"
                autoComplete="one-time-code"
                value={mfaCode}
                onChange={(event) => setMfaCode(event.target.value)}
                required
              />
            </Field>
            {formError && <FieldError>{formError}</FieldError>}
            <Button type="submit" disabled={isFetching}>
              {isFetching ? "Verifying..." : "Verify"}
            </Button>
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
                  aria-invalid={Boolean(errors?.fields?.identifier)}
                  required
                />
                {errors?.fields?.identifier?.message && (
                  <FieldError>{errors.fields.identifier.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors?.fields?.password)}
                  required
                />
                {errors?.fields?.password?.message && (
                  <FieldError>{errors.fields.password.message}</FieldError>
                )}
              </Field>
              {formError && <FieldError>{formError}</FieldError>}
              <Button type="submit" disabled={isFetching}>
                {isFetching ? "Signing in..." : "Sign in"}
              </Button>
            </form>
            <FieldSeparator>Or continue with</FieldSeparator>
            <Button
              variant="outline"
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isFetching}
            >
              <GoogleIcon />
              Continue with Google
            </Button>
            <FieldDescription className="text-center">
              Don&apos;t have an account?{" "}
              <Link href="/sign-up" className="underline underline-offset-4">
                Sign up
              </Link>
            </FieldDescription>
          </>
        )}
      </FieldGroup>
    </div>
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
