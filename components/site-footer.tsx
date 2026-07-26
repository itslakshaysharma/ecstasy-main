import Link from 'next/link'
import { Starburst } from '@/components/starburst'

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-foreground/15 bg-background">
      <div className="mx-auto flex max-w-[110rem] flex-col gap-10 px-5 py-14 md:px-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Link href="/" className="font-mono text-4xl uppercase tracking-[0.15em]">
              Ecstasy
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Printed photobooks for the four years you will keep describing as the best ones.
            </p>
          </div>

          <nav className="flex flex-col gap-2" aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">Explore</p>
            <a href="/#opposites" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Manifesto</a>
            <a href="/#expo" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Expo</a>
            <a href="/#college" className="text-sm text-muted-foreground transition-colors hover:text-foreground">College days</a>
          </nav>

          <nav className="flex flex-col gap-2" aria-label="Account">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary">Studio</p>
            <Link href="/studio" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Templates</Link>
            <Link href="/login" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Log in</Link>
            <Link href="/signup" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Sign up</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4 border-t border-foreground/10 pt-6">
          <Starburst className="h-4 w-4 shrink-0 text-primary" />
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Ecstasy™ Batch△ — Keep the nights. Remember the names.
          </p>
        </div>
      </div>
    </footer>
  )
}
