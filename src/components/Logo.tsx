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
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-pq-teal text-white shadow-[0_6px_16px_-6px_rgba(14,147,132,0.9)]">
        <PawMark className="h-5 w-5" />
      </span>
      <span className={`text-[1.35rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-pq-ink'}`}>
        PawQuest
        <sup className={`ml-0.5 text-[0.55rem] font-bold tracking-normal ${light ? 'text-white/55' : 'text-pq-slate'}`}>
          ™
        </sup>
      </span>
    </span>
  )
}
