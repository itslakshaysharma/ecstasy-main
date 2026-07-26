export function Starburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <path d="M50 0 55 40 100 50 55 60 50 100 45 60 0 50 45 40Z" />
      <path d="M18 18 52 44 82 82 48 56Z" opacity="0.85" />
      <path d="M82 18 56 48 18 82 44 52Z" opacity="0.85" />
    </svg>
  )
}
