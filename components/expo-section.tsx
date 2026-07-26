'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Starburst } from '@/components/starburst'
import { templates } from '@/lib/templates'

const count = templates.length

export function ExpoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduced(true)
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return

      setProgress(Math.min(1, Math.max(0, -rect.top / scrollable)))
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const active = Math.min(count - 1, Math.floor(progress * count + 0.35))
  const activeTemplate = templates[active]

  if (reduced) {
    return <ExpoStatic />
  }

  return (
    <section
      ref={sectionRef}
      id="expo"
      className="relative w-full bg-background"
      style={{ height: `${count * 90 + 60}svh` }}
      aria-label="Template expo"
    >
      <div className="grain sticky top-0 h-svh overflow-hidden">
        {/* vanishing point walls */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(60% 60% at 50% 50%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%)',
          }}
        />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-foreground/20"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0 L30 34 M100 0 L70 34 M0 100 L30 66 M100 100 L70 66" stroke="currentColor" strokeWidth="0.12" fill="none" />
          <rect x="30" y="34" width="40" height="32" stroke="currentColor" strokeWidth="0.12" fill="none" />
        </svg>

        {/* flying artworks */}
        <div className="tunnel absolute inset-0">
          {templates.map((template, index) => {
            const t = progress * count - index + 0.5
            const z = -1700 + t * 2100
            const visible = t > -0.15 && t < 1.35
            const opacity = t < 0.1 ? Math.max(0, (t + 0.15) / 0.25) : t > 1 ? Math.max(0, 1 - (t - 1) / 0.35) : 1
            const drift = (index % 2 === 0 ? -1 : 1) * 6

            return (
              <figure
                key={template.id}
                className="tunnel-card"
                style={{
                  transform: `translate(-50%, -50%) translate3d(${drift}vw, ${drift * -0.4}vh, ${z}px) rotate(${drift * 0.25}deg)`,
                  opacity: visible ? opacity : 0,
                  visibility: visible ? 'visible' : 'hidden',
                }}
              >
                <img src={template.preview || '/placeholder.svg'} alt={`${template.name} template spread`} />
              </figure>
            )
          })}
        </div>

        {/* title */}
        <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-5 md:p-10">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
                00_{active + 1}
              </p>
              <h2 className="mt-2 font-mono text-6xl uppercase leading-none tracking-tight md:text-8xl">
                <span className="text-primary">(</span> Expo <span className="text-primary">)</span>
              </h2>
            </div>
            <Starburst className="h-5 w-5 text-foreground/60" />
          </div>

          <div className="flex items-end justify-between gap-8">
            <div className="max-w-xs">
              <p className="font-mono text-xl uppercase tracking-[0.15em] text-primary">
                {activeTemplate.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {activeTemplate.description}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {activeTemplate.spreads} spreads / {activeTemplate.finish}
              </p>
            </div>

            <div className="pointer-events-auto flex flex-col items-end gap-3">
              <p className="font-mono text-5xl uppercase leading-none md:text-7xl">
                {activeTemplate.name}
              </p>
              <Link
                href="/studio"
                className="border-2 border-foreground bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Browse all templates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExpoStatic() {
  return (
    <section id="expo" className="bg-background px-5 py-24 md:px-10" aria-label="Template expo">
      <h2 className="font-mono text-6xl uppercase tracking-tight md:text-8xl">
        <span className="text-primary">(</span> Expo <span className="text-primary">)</span>
      </h2>
      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <figure key={template.id} className="flex flex-col gap-3">
            <img
              src={template.preview || '/placeholder.svg'}
              alt={`${template.name} template spread`}
              className="w-full border border-foreground/20"
            />
            <figcaption>
              <p className="font-mono text-2xl uppercase">{template.name}</p>
              <p className="text-sm text-muted-foreground">{template.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <Link
        href="/studio"
        className="mt-12 inline-block border-2 border-foreground bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-background"
      >
        Browse all templates
      </Link>
    </section>
  )
}
