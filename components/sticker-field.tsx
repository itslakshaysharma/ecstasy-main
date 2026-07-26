'use client'

import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

type Sticker = {
  id: string
  kind: 'text' | 'photo'
  label?: string
  src?: string
  variant: string
  x: number
  y: number
  rotate: number
}

const initial: Sticker[] = [
  { id: 's1', kind: 'text', label: 'Class of forever', variant: 'sticker--round', x: 8, y: 14, rotate: -8 },
  { id: 's2', kind: 'text', label: '3 a.m. crew', variant: 'sticker--cream', x: 74, y: 9, rotate: 7 },
  { id: 's3', kind: 'photo', src: '/college-friends-4.png', variant: 'sticker--photo', x: 80, y: 55, rotate: 6 },
  { id: 's4', kind: 'text', label: 'No sleep', variant: 'sticker--outline', x: 12, y: 70, rotate: 5 },
  { id: 's5', kind: 'photo', src: '/college-friends-8.png', variant: 'sticker--photo', x: 4, y: 40, rotate: -7 },
  { id: 's6', kind: 'text', label: 'Hostel block C', variant: 'sticker--cream sticker--round', x: 62, y: 78, rotate: -5 },
  { id: 's7', kind: 'text', label: 'Print it', variant: '', x: 44, y: 88, rotate: 3 },
]

export function StickerField() {
  const [stickers, setStickers] = useState(initial)
  const [dragging, setDragging] = useState<string | null>(null)
  const [top, setTop] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef({ x: 0, y: 0 })

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>, id: string) => {
    const container = containerRef.current
    if (!container) return

    const bounds = container.getBoundingClientRect()
    const sticker = stickers.find((item) => item.id === id)
    if (!sticker) return

    offsetRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 100 - sticker.x,
      y: ((event.clientY - bounds.top) / bounds.height) * 100 - sticker.y,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(id)
    setTop(id)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>, id: string) => {
    if (dragging !== id) return
    const container = containerRef.current
    if (!container) return

    const bounds = container.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100 - offsetRef.current.x
    const y = ((event.clientY - bounds.top) / bounds.height) * 100 - offsetRef.current.y

    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? { ...sticker, x: Math.min(92, Math.max(0, x)), y: Math.min(92, Math.max(0, y)) }
          : sticker,
      ),
    )
  }

  const onKeyDown = (event: React.KeyboardEvent, id: string) => {
    const step = event.shiftKey ? 6 : 2
    const deltas: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const delta = deltas[event.key]
    if (!delta) return

    event.preventDefault()
    setTop(id)
    setStickers((current) =>
      current.map((sticker) =>
        sticker.id === id
          ? {
              ...sticker,
              x: Math.min(92, Math.max(0, sticker.x + delta[0])),
              y: Math.min(92, Math.max(0, sticker.y + delta[1])),
            }
          : sticker,
      ),
    )
  }

  return (
    <div
      ref={containerRef}
      className="sticker-field absolute inset-0 z-20"
      role="application"
      aria-label="Draggable stickers. Focus a sticker and use arrow keys to move it."
    >
      {stickers.map((sticker) => (
        <div
          key={sticker.id}
          role="button"
          tabIndex={0}
          data-dragging={dragging === sticker.id}
          onPointerDown={(event) => onPointerDown(event, sticker.id)}
          onPointerMove={(event) => onPointerMove(event, sticker.id)}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
          onKeyDown={(event) => onKeyDown(event, sticker.id)}
          className={`sticker ${sticker.variant} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
          style={{
            left: `${sticker.x}%`,
            top: `${sticker.y}%`,
            transform: `rotate(${sticker.rotate}deg)`,
            zIndex: top === sticker.id ? 30 : 20,
          }}
          aria-label={sticker.kind === 'photo' ? 'Photo sticker' : sticker.label}
        >
          {sticker.kind === 'photo' ? (
            <img src={sticker.src || '/placeholder.svg'} alt="" draggable={false} />
          ) : (
            <span className="sticker-body">{sticker.label}</span>
          )}
        </div>
      ))}
    </div>
  )
}
