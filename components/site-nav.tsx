'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const links = [
  { href: '/#opposites', label: 'Manifesto' },
  { href: '/#expo', label: 'Expo' },
  { href: '/#college', label: 'College Days' },
  { href: '/studio', label: 'Templates' },
]

export function SiteNav() {
  const [lifted, setLifted] = useState(false)

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-all duration-500 ${
        lifted
          ? 'translate-y-0 border-foreground/10 bg-background/80 opacity-100 backdrop-blur-md'
          : '-translate-y-full border-transparent opacity-0'
      }`}
      aria-hidden={!lifted}
    >
      <nav className="mx-auto flex max-w-[110rem] items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link
          href="/"
          className="font-mono text-xl uppercase tracking-[0.2em] transition-colors hover:text-primary"
        >
          Ecstasy
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="border-2 border-foreground bg-foreground px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Start a book
          </Link>
        </div>
      </nav>
    </div>
  )
}
