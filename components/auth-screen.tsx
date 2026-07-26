'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Starburst } from '@/components/starburst'

type Mode = 'login' | 'signup'

const collage = [
  '/college-friends-2.png',
  '/college-friends-5.png',
  '/college-friends-7.png',
  '/college-friends-3.png',
]

export function AuthScreen({ mode }: { mode: Mode }) {
  const isSignup = mode === 'signup'
  const [values, setValues] = useState({ name: '', email: '', password: '', batch: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'working' | 'done'>('idle')

  const update = (field: string, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next: Record<string, string> = {}

    if (isSignup && values.name.trim().length < 2) next.name = 'We need a name for the cover.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'That email does not look real.'
    if (values.password.length < 8) next.password = 'Eight characters minimum.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    setStatus('working')
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <main className="relative flex min-h-svh flex-col bg-background text-foreground lg:flex-row">
      {/* ---------- left: poster ---------- */}
      <section className="grain relative flex min-h-[42svh] flex-1 flex-col justify-between overflow-hidden p-6 md:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(90% 70% at 20% 10%, color-mix(in oklch, var(--primary) 55%, transparent), transparent 65%)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="font-mono text-lg uppercase tracking-[0.2em]">
            Ecstasy
          </Link>
          <Starburst className="h-6 w-6 text-primary" />
        </div>

        <div className="relative z-10 flex flex-col gap-6">
          <h1 className="text-balance font-mono text-6xl uppercase leading-[0.85] tracking-tight md:text-8xl">
            {isSignup ? (
              <>
                Print the<br />
                <span className="text-primary">years</span> before<br />
                you forget them.
              </>
            ) : (
              <>
                Back for<br />
                <span className="text-primary">more</span><br />
                nostalgia.
              </>
            )}
          </h1>

          <div className="flex -space-x-4">
            {collage.map((src, index) => (
              <img
                key={src}
                src={src || '/placeholder.svg'}
                alt=""
                className="h-20 w-20 border-2 border-foreground object-cover md:h-24 md:w-24"
                style={{
                  transform: `rotate(${(index % 2 === 0 ? -1 : 1) * (3 + index)}deg)`,
                  filter: 'sepia(0.4) saturate(1.6) contrast(1.05)',
                }}
              />
            ))}
          </div>
        </div>

        <p className="relative z-10 max-w-sm text-[10px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
          A living archive of friendship, freedom and college days.
        </p>
      </section>

      {/* ---------- right: form ---------- */}
      <section className="flex flex-1 items-center justify-center border-t-2 border-foreground/15 p-6 md:p-10 lg:border-l-2 lg:border-t-0">
        <div className="w-full max-w-md">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary">
            {isSignup ? '00_new here' : '00_welcome back'}
          </p>
          <h2 className="mt-3 font-mono text-4xl uppercase tracking-tight md:text-5xl">
            {isSignup ? 'Create account' : 'Log in'}
          </h2>

          {status === 'done' ? (
            <div className="mt-8 border-2 border-primary bg-primary/10 p-6">
              <p className="font-mono text-2xl uppercase">
                {isSignup ? 'You are in.' : 'Welcome back.'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Authentication is not wired to a database yet, so this is a demo confirmation. Head
                to the templates and start building your book.
              </p>
              <Link
                href="/studio"
                className="mt-5 inline-block border-2 border-foreground bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Choose a template
              </Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-5">
              {isSignup && (
                <Field
                  id="name"
                  label="Full name"
                  value={values.name}
                  error={errors.name}
                  onChange={(value) => update('name', value)}
                  autoComplete="name"
                />
              )}

              <Field
                id="email"
                label="Email"
                type="email"
                value={values.email}
                error={errors.email}
                onChange={(value) => update('email', value)}
                autoComplete="email"
              />

              <Field
                id="password"
                label="Password"
                type="password"
                value={values.password}
                error={errors.password}
                onChange={(value) => update('password', value)}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
              />

              {isSignup && (
                <Field
                  id="batch"
                  label="Batch / College (optional)"
                  value={values.batch}
                  onChange={(value) => update('batch', value)}
                />
              )}

              <button
                type="submit"
                disabled={status === 'working'}
                className="mt-2 border-2 border-foreground bg-primary px-6 py-4 font-mono text-sm uppercase tracking-[0.25em] text-primary-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60"
              >
                {status === 'working' ? 'One second…' : isSignup ? 'Create account' : 'Log in'}
              </button>

              <p className="text-center text-xs uppercase tracking-[0.15em] text-muted-foreground">
                {isSignup ? 'Already have an account? ' : 'No account yet? '}
                <Link
                  href={isSignup ? '/login' : '/signup'}
                  className="border-b border-primary text-foreground transition-colors hover:text-primary"
                >
                  {isSignup ? 'Log in' : 'Sign up'}
                </Link>
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  type?: string
  autoComplete?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`border-b-2 bg-transparent px-1 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary ${
          error ? 'border-destructive' : 'border-foreground/30'
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
