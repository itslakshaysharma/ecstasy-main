'use client'

import { useEffect, useRef, useState } from 'react'
import { StickerField } from '@/components/sticker-field'
import { Starburst } from '@/components/starburst'

const quote =
  'The most exciting years are the ones you cannot repeat. You think you are collecting degrees, but you are collecting people. The less you plan a night, the more you remember it.'

const words = quote.split(' ')

export function OppositesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [lit, setLit] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLit(words.length)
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

      // 0 at the moment the section pins, 1 when it releases
      const raw = -rect.top / scrollable
      const eased = Math.min(1, Math.max(0, (raw - 0.06) / 0.72))
      setLit(Math.round(eased * words.length))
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

  return (
    <>
      <div className="gradient-bridge relative w-full" aria-hidden="true" />

      <section
        ref={sectionRef}
        id="opposites"
        className="relative h-[280svh] w-full bg-background"
        aria-label="Manifesto"
      >
        <div className="grain sticky top-0 flex h-svh flex-col overflow-hidden">
          <div className="relative z-10 flex items-center gap-4 px-5 pt-8 md:px-10">
            <Starburst className="h-6 w-6 shrink-0 text-primary" />
            <div className="h-px flex-1 bg-foreground/25" />
            <Starburst className="h-6 w-6 shrink-0 text-primary" />
          </div>

          <StickerField />

          <div className="relative z-10 flex flex-1 items-center justify-center px-5 md:px-10">
            <p className="pointer-events-none mx-auto max-w-5xl text-center font-mono text-[7vw] uppercase leading-[0.92] tracking-tight md:text-[4.4vw]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`} className="reveal-word" data-lit={index < lit}>
                  {word}{' '}
                </span>
              ))}
            </p>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-6 px-5 pb-8 md:px-10">
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
              Ecstasy™<br />Batch△
            </p>
            <p className="text-right text-sm italic text-muted-foreground md:text-base">
              The Philosophy of College Days{' '}
              <span className="text-primary">(</span> From First Day to Last{' '}
              <span className="text-primary">)</span>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
