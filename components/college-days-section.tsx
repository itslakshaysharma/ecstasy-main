'use client'

import Link from 'next/link'
import { Starburst } from '@/components/starburst'

const marqueeWords = [
  'Late nights',
  'Canteen debt',
  'Last benches',
  'Group projects',
  'Fest week',
  'Hostel corridors',
  'Bunked lectures',
  'Cheap chai',
]

const chapters = [
  {
    index: '01',
    title: 'You never plan the good ones',
    body: 'The best night of four years started as somebody saying they were bored. No tickets, no reservation, no photos planned. Then somebody pulled out a phone and now it is the only picture that matters.',
    image: '/college-friends-1.png',
  },
  {
    index: '02',
    title: 'The people become the place',
    body: 'You will forget which classroom, which floor, which semester. You will not forget who was sitting next to you. Buildings are just where it happened.',
    image: '/college-friends-6.png',
  },
  {
    index: '03',
    title: 'It ends without announcing itself',
    body: 'There is no final scene. One week everyone is there, and the next week the group chat is the only room left. That is exactly why it belongs in print.',
    image: '/college-friends-9.png',
  },
]

const stats = [
  { value: '1,400', label: 'Days on campus' },
  { value: '~9k', label: 'Photos on your phone' },
  { value: '12', label: 'You actually printed' },
  { value: '1', label: 'Book that fixes that' },
]

export function CollegeDaysSection() {
  return (
    <section id="college" className="relative bg-background" aria-label="College days">
      {/* ---------- marquee ---------- */}
      <div className="grain relative overflow-hidden border-y-2 border-foreground/15 py-6">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={copy === 1}>
              {marqueeWords.map((word) => (
                <span key={word} className="flex items-center gap-12 font-mono text-3xl uppercase tracking-tight md:text-5xl">
                  {word}
                  <Starburst className="h-4 w-4 shrink-0 text-primary" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- headline ---------- */}
      <div className="grain relative mx-auto flex max-w-[110rem] flex-col gap-8 px-5 py-24 md:px-10 md:py-36">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary">00_7 / why it matters</p>
        <h2 className="max-w-5xl text-balance font-mono text-[13vw] uppercase leading-[0.85] tracking-tight md:text-[7.5vw]">
          Everyone tells you these are the best days. Nobody tells you to keep them.
        </h2>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          College is the last time your whole world lives within walking distance. Then it scatters
          across cities and time zones, and all you have left is a camera roll you never scroll back
          through. Ecstasy turns that roll into an object you can hold.
        </p>
      </div>

      {/* ---------- stats ---------- */}
      <div className="grid grid-cols-2 border-y-2 border-foreground/15 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-2 border-foreground/15 p-6 [&:not(:nth-child(2n))]:border-r-2 md:[&:not(:last-child)]:border-r-2"
          >
            <p className="font-mono text-5xl uppercase leading-none text-primary md:text-6xl">{stat.value}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ---------- chapters ---------- */}
      <div className="mx-auto flex max-w-[110rem] flex-col px-5 md:px-10">
        {chapters.map((chapter, index) => (
          <article
            key={chapter.index}
            className={`flex flex-col items-center gap-8 border-b-2 border-foreground/10 py-16 md:gap-16 md:py-24 ${
              index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
            }`}
          >
            <div className="relative w-full md:w-1/2">
              <img
                src={chapter.image || '/placeholder.svg'}
                alt=""
                className="w-full border-2 border-foreground/20 object-cover"
                style={{ filter: 'sepia(0.3) saturate(1.4) contrast(1.05)' }}
              />
              <span className="absolute -top-4 left-4 border-2 border-foreground bg-primary px-3 py-1 font-mono text-sm uppercase tracking-[0.2em] text-primary-foreground">
                {chapter.index}
              </span>
            </div>

            <div className="flex w-full flex-col gap-5 md:w-1/2">
              <h3 className="text-balance font-mono text-4xl uppercase leading-[0.9] tracking-tight md:text-6xl">
                {chapter.title}
              </h3>
              <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {chapter.body}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* ---------- cta ---------- */}
      <div className="grain relative flex flex-col items-center gap-8 px-5 py-28 text-center md:px-10 md:py-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 50% 100%, color-mix(in oklch, var(--primary) 40%, transparent), transparent 70%)',
          }}
        />
        <Starburst className="relative z-10 h-8 w-8 text-primary" />
        <h2 className="relative z-10 max-w-4xl text-balance font-mono text-[12vw] uppercase leading-[0.85] tracking-tight md:text-[7vw]">
          Make the book before the group chat goes quiet.
        </h2>
        <Link
          href="/studio"
          className="relative z-10 border-2 border-foreground bg-foreground px-8 py-5 font-mono text-sm uppercase tracking-[0.3em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Pick your template
        </Link>
      </div>
    </section>
  )
}
