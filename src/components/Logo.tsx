interface PawMarkProps {
  className?: string
}

export function PawMark({ className }: PawMarkProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="24" cy="32" rx="12" ry="10" fill="currentColor" />
      <ellipse cx="9.5" cy="20" rx="5.5" ry="7" fill="currentColor" />
      <ellipse cx="18.5" cy="12.5" rx="5.5" ry="7.5" fill="currentColor" />
      <ellipse cx="29.5" cy="12.5" rx="5.5" ry="7.5" fill="currentColor" />
      <ellipse cx="38.5" cy="20" rx="5.5" ry="7" fill="currentColor" />
    </svg>
  )
}

interface LogoProps {
  light?: boolean
  className?: string
}

export function Logo({ light = false, className }: LogoProps) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-2 ${className ?? ''}`}>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-pq-teal text-white shadow-[0_6px_16px_-6px_rgba(14,147,132,0.9)] sm:h-9 sm:w-9">
        <PawMark className="h-4 w-4 sm:h-5 sm:w-5" />
      </span>
      <span
        className={`truncate font-display text-[1.2rem] font-extrabold tracking-tight sm:text-[1.35rem] ${
          light ? 'text-white' : 'text-pq-ink'
        }`}
      >
        PawQuest
        <sup className={`ml-0.5 align-super text-[0.5rem] font-bold tracking-normal sm:text-[0.55rem] ${
          light ? 'text-white/55' : 'text-pq-slate'
        }`}>
          ™
        </sup>
      </span>
    </span>
  )
}
