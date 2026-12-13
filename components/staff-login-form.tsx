'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type StaffLoginFormProps = {
  nextPath: '/staff' | '/admin'
  notice?: string
}

function getLoginErrorMessage(error: unknown) {
  const authError = error as { code?: string; status?: number }

  if (authError?.code === 'email_not_confirmed') {
    return 'Confirm your email address before signing in.'
  }
  if (authError?.code === 'over_request_rate_limit' || authError?.status === 429) {
    return 'Too many attempts. Wait a moment, then try again.'
  }
  if (authError?.code === 'invalid_credentials') {
    return 'Invalid email or password.'
  }
  return 'Sign-in is temporarily unavailable. Please try again.'
}

export function StaffLoginForm({ nextPath, notice }: StaffLoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const supabase = createClient()
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })

    if (signInError) {
      setError(getLoginErrorMessage(signInError))
      setIsSubmitting(false)
      return
    }

    const { data: role, error: roleError } = await supabase.rpc(
      'get_salon_portal_role',
    )

    if (roleError || (role !== 'staff' && role !== 'admin')) {
      await supabase.auth.signOut()
      setError('This account is not enabled for a salon portal. Contact the salon administrator.')
      setIsSubmitting(false)
      return
    }

    router.replace(nextPath === '/admin' && role !== 'admin' ? '/staff' : nextPath)
    router.refresh()
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8 text-foreground">
      <section className="w-full max-w-sm rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          The Edit Atelier
        </p>
        <h1 className="mt-8 font-serif text-3xl text-balance">Staff sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Use your approved salon account to continue to the secure workspace.
        </p>

        {notice && (
          <p className="mt-5 rounded-xl bg-secondary px-4 py-3 text-sm text-secondary-foreground" role="status">
            {notice}
          </p>
        )}

        <form className="mt-7 flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="staff-email">Email address</label>
            <input
              autoComplete="username"
              className="h-12 rounded-xl border border-input bg-background px-4 text-base outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              id="staff-email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="staff-password">Password</label>
            <input
              autoComplete="current-password"
              className="h-12 rounded-xl border border-input bg-background px-4 text-base outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
              id="staff-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error && (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          <button
            className="mt-2 min-h-12 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Checking access…' : 'Sign in'}
          </button>
        </form>

        <a className="mt-7 inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 hover:underline" href="/">
          Return to salon website
        </a>
      </section>
    </main>
  )
}
