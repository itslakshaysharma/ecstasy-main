'use client'

import { useEffect, useState } from 'react'

const revealOrder = [
  17, 9, 25, 3, 30, 12, 21, 6, 28, 15, 1, 33, 19, 8, 23, 5, 31, 14,
  26, 11, 20, 7, 29,
]

const pixelTiles = Array.from({ length: 35 }, (_, index) => {
  const revealIndex = revealOrder.indexOf(index)

  return {
    active: revealIndex !== -1,
    threshold: revealIndex * 4.1,
  }
})

export function EcstasyHero() {
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(100)
      setLoaded(true)
      return
    }

    const startedAt = performance.now()
    const duration = 3200
    const interval = window.setInterval(() => {
      const next = Math.min(100, Math.round(((performance.now() - startedAt) / duration) * 100))
      setProgress(next)

      if (next >= 100) {
        window.clearInterval(interval)
        window.setTimeout(() => setLoaded(true), 450)
      }
    }, 45)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <main className="relative min-h-svh overflow-x-hidden bg-background text-foreground">
      <section
        aria-label="Ecstasy — a tribute to college friendship"
        className={`hero-stage relative h-svh overflow-hidden ${loaded ? 'is-loaded' : ''}`}
      >
        <div className="hero-photo absolute inset-0" aria-hidden="true" />
        <div className="hero-shade absolute inset-0" aria-hidden="true" />
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 z-[1] h-64" aria-hidden="true" />

        <header className="relative z-10 flex items-start justify-between p-5 md:p-8">
          <div className="meta-grid hidden text-[10px] uppercase leading-relaxed tracking-wide md:grid">
            <span>Years</span><span>2022—26</span>
            <span>Place</span><span>Campus</span>
          </div>
          <p className="max-w-48 text-[10px] uppercase leading-relaxed tracking-wide md:max-w-56">
            A living archive of friendship,<br />freedom and college days.
          </p>
          <div className="text-right text-[10px] uppercase leading-relaxed tracking-wide">
            <p>Friendship</p>
            <p>Forever</p>
          </div>
        </header>

        <div className="hero-logo-wrap absolute inset-0 z-10 flex items-center justify-center px-5">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-Mg5zT4AmMn3JAGdeO7iEnMil03MEuS.png"
            alt="Ecstasy"
            className="ecstasy-logo h-auto w-[108vw] max-w-none object-contain md:w-[102vw]"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5 text-[10px] uppercase tracking-wide md:p-8">
          <p>Batch<br />Collection</p>
          <p className="hidden text-center md:block">Keep the nights.<br />Remember the names.</p>
          <a href="#memories" className="border-b border-current pb-1 transition-opacity hover:opacity-60">
            Enter archive
          </a>
        </div>
      </section>

      <section id="memories" className="tagline-section relative z-20 flex min-h-svh items-center justify-center px-6 py-24 text-center">
        <div className="tagline-content mx-auto flex max-w-6xl flex-col items-center gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground">Ecstasy, class of forever</p>
          <h2 className="text-balance font-mono text-6xl uppercase leading-[0.9] tracking-tight md:text-8xl lg:text-9xl">
            College days.<br />Forever ours.
          </h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            The nights blurred. The friendships didn&apos;t.
          </p>
        </div>
      </section>

      <div
        className={`loader fixed inset-0 z-50 bg-background text-foreground ${loaded ? 'is-hidden' : ''}`}
        aria-hidden={loaded}
      >
        <div className="flex h-full flex-col justify-between p-5 md:p-8">
          <div className="flex justify-between text-[10px] uppercase leading-relaxed tracking-wide">
            <div className="meta-grid grid">
              <span>Years</span><span>2022—26</span>
              <span>Dept.</span><span>College Days</span>
            </div>
            <p className="text-center">Story<br />From strangers to family.</p>
            <p className="text-right">Youth<br />Unfiltered</p>
          </div>

          <div className="glitch-frame" role="img" aria-label="College memories progressively assembling into a pixel collage">
            <div className="pixel-grid">
              {pixelTiles.map((tile, index) => {
                const visible = tile.active && progress >= tile.threshold

                return (
                  <div
                    key={index}
                    className={`memory-pixel ${visible ? 'is-visible' : ''}`}
                    style={{
                      backgroundImage: "url('/college-friends-1.png')",
                      backgroundPosition: `${(index % 7) * 16.67}% ${Math.floor(index / 7) * 25}%`,
                      transitionDelay: `${(index % 4) * 22}ms`,
                    }}
                  />
                )
              })}
            </div>
            <div className="glitch-scan" aria-hidden="true" />
          </div>

          <div className="flex items-end gap-6 text-[10px] uppercase tracking-wide">
            <p className="w-28">Friendship<br />Collection</p>
            <div className="mb-1 h-px flex-1 bg-foreground/60" />
            <div className="flex items-baseline gap-2 font-mono">
              <span className="text-base md:text-xl">Loading</span>
              <span className="text-5xl tabular-nums md:text-7xl">{progress}</span>
              <span className="text-xl">%</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
