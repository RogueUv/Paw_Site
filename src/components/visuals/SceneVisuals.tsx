const INK = '#1b1f22'
const CHARCOAL = '#242a2e'
const CREAM = '#f6f1e7'
const SAND = '#efe6d5'
const DECK = '#f1e9da'
const TEAL = '#0e9384'
const TEAL_DARK = '#0a6f65'
const TREAT = '#d99544'
const SLATE = '#5b6469'

interface VisualProps {
  className?: string
  title?: string
}

export function ScentHuntVisual({ className, title = 'Scent Hunt activity detail' }: VisualProps) {
  const holes = [170, 275, 380, 485]
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <rect x="80" y="140" width="480" height="260" rx="70" fill={SAND} stroke="#ded1b8" strokeWidth="3" />
      {holes.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="270" r="30" fill={INK} />
          <circle cx={x} cy="270" r="14" fill="#0b4f49" />
          {i === 1 && <circle cx={x} cy="280" r="12" fill={TREAT} />}
        </g>
      ))}
      <path d="M170 226 q-20 -34 4 -56 q24 -22 4 -50" fill="none" stroke={SLATE} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14" />
      <path d="M380 226 q20 -34 -4 -56 q-24 -22 -4 -50" fill="none" stroke={SLATE} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14" />
      <path d="M485 226 q24 -30 6 -58" fill="none" stroke={SLATE} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14" />
      <path d="M470 452 C 442 410 430 372 408 344" fill="none" stroke={TEAL} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 14" />
      <g transform="rotate(-24 505 505)">
        <ellipse cx="505" cy="505" rx="96" ry="60" fill={CHARCOAL} />
        <ellipse cx="596" cy="488" rx="27" ry="21" fill={INK} />
        <ellipse cx="505" cy="536" rx="52" ry="14" fill={INK} opacity="0.35" />
      </g>
      <circle cx="118" cy="500" r="13" fill={TREAT} />
      <circle cx="158" cy="536" r="10" fill={TREAT} />
    </svg>
  )
}

export function PawRotateVisual({ className, title = 'Paw and Rotate activity detail' }: VisualProps) {
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <circle cx="320" cy="340" r="214" fill={DECK} />
      <circle cx="320" cy="340" r="172" fill="none" stroke={TEAL} strokeWidth="54" />
      <circle cx="320" cy="340" r="172" fill="none" stroke={TEAL_DARK} strokeWidth="54" strokeDasharray="70 36" opacity="0.3" />
      <circle cx="320" cy="340" r="96" fill={DECK} stroke={CHARCOAL} strokeWidth="4" />
      <ellipse cx="320" cy="356" rx="22" ry="17" fill={CHARCOAL} />
      <circle cx="292" cy="330" rx="9" ry="11" fill={CHARCOAL} />
      <circle cx="309" cy="317" rx="9" ry="11" fill={CHARCOAL} />
      <circle cx="333" cy="317" rx="9" ry="11" fill={CHARCOAL} />
      <circle cx="350" cy="330" rx="9" ry="11" fill={CHARCOAL} />
      <circle cx="486" cy="340" r="24" fill={TREAT} />
      <rect x="456" y="302" width="60" height="76" rx="18" fill={DECK} stroke={CHARCOAL} strokeWidth="4" transform="rotate(14 486 340)" />
      <circle cx="252" cy="182" r="24" fill={TREAT} />
      <g transform="rotate(-18 268 166)">
        <rect x="238" y="130" width="60" height="72" rx="18" fill={DECK} stroke={CHARCOAL} strokeWidth="4" />
      </g>
      <path d="M320 84 A256 256 0 0 1 545 468" fill="none" stroke={CHARCOAL} strokeWidth="6" strokeLinecap="round" strokeDasharray="2 20" />
      <polygon points="0,-15 30,0 0,15" transform="translate(545 468) rotate(136)" fill={CHARCOAL} />
    </svg>
  )
}

export function SlideSolveVisual({ className, title = 'Slide and Solve activity detail' }: VisualProps) {
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <rect x="60" y="230" width="520" height="240" rx="64" fill={DECK} />
      <path d="M250 178 H 400" fill="none" stroke={SLATE} strokeWidth="6" strokeLinecap="round" strokeDasharray="4 18" />
      <polygon points="0,-12 24,0 0,12" transform="translate(412 178)" fill={SLATE} />
      <rect x="104" y="304" width="432" height="96" rx="48" fill={INK} />
      <circle cx="196" cy="352" r="36" fill={CREAM} />
      <circle cx="196" cy="352" r="26" fill={TREAT} />
      <circle cx="316" cy="352" r="36" fill={CREAM} />
      <circle cx="316" cy="352" r="26" fill={TREAT} />
      <rect x="352" y="298" width="176" height="108" rx="54" fill={TEAL} stroke={TEAL_DARK} strokeWidth="4" />
      <rect x="414" y="330" width="10" height="44" rx="5" fill={CREAM} opacity="0.85" />
      <rect x="434" y="330" width="10" height="44" rx="5" fill={CREAM} opacity="0.85" />
      <rect x="454" y="330" width="10" height="44" rx="5" fill={CREAM} opacity="0.85" />
      <circle cx="500" cy="524" r="14" fill={TREAT} />
      <circle cx="160" cy="536" r="10" fill={TREAT} opacity="0.7" />
    </svg>
  )
}

export function TreatEscapeVisual({ className, title = 'Treat Escape activity detail' }: VisualProps) {
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <path
        d="M140 160 H 420 A 70 70 0 0 1 420 300 H 220 A 70 70 0 0 0 220 440 H 452"
        fill="none"
        stroke="#ded1b8"
        strokeWidth="74"
        strokeLinecap="round"
      />
      <path
        d="M140 160 H 420 A 70 70 0 0 1 420 300 H 220 A 70 70 0 0 0 220 440 H 452"
        fill="none"
        stroke={CREAM}
        strokeWidth="60"
        strokeLinecap="round"
      />
      <circle cx="205" cy="160" r="16" fill={TREAT} />
      <circle cx="330" cy="160" r="16" fill={TREAT} />
      <circle cx="487" cy="232" r="16" fill={TREAT} />
      <circle cx="330" cy="300" r="16" fill={TREAT} />
      <circle cx="155" cy="372" r="16" fill={TREAT} />
      <circle cx="330" cy="440" r="16" fill={TREAT} />
      <rect x="444" y="398" width="34" height="84" rx="17" fill={CHARCOAL} />
      <path d="M462 500 V 528" fill="none" stroke={SLATE} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 14" />
      <circle cx="462" cy="556" r="18" fill={TREAT} />
      <circle cx="140" cy="520" r="12" fill={TREAT} opacity="0.55" />
      <circle cx="186" cy="552" r="9" fill={TREAT} opacity="0.4" />
    </svg>
  )
}

export function SnackPouchVisual({ className, title = 'PawQuest Snack Blend refill pouch' }: VisualProps) {
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <ellipse cx="320" cy="540" rx="170" ry="26" fill={INK} opacity="0.08" />
      <rect x="216" y="112" width="208" height="46" rx="14" fill="#d9cbb0" />
      <rect x="200" y="146" width="240" height="380" rx="30" fill={SAND} stroke="#ded1b8" strokeWidth="3" />
      <rect x="200" y="250" width="240" height="140" fill={TEAL} />
      <g fill={CREAM}>
        <ellipse cx="320" cy="336" rx="24" ry="19" />
        <ellipse cx="287" cy="304" rx="10" ry="12" />
        <ellipse cx="307" cy="290" rx="10" ry="12" />
        <ellipse cx="333" cy="290" rx="10" ry="12" />
        <ellipse cx="353" cy="304" rx="10" ry="12" />
      </g>
      <text
        x="320"
        y="430"
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontWeight="800"
        fontSize="34"
        fill={CHARCOAL}
        letterSpacing="0.5"
      >
        PawQuest
      </text>
      <text
        x="320"
        y="464"
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontWeight="600"
        fontSize="17"
        fill={SLATE}
        letterSpacing="4"
      >
        SNACK BLEND
      </text>
      <circle cx="252" cy="556" r="13" fill={TREAT} />
      <circle cx="292" cy="576" r="10" fill="#c9843a" />
      <circle cx="332" cy="558" r="12" fill={TREAT} />
      <circle cx="372" cy="574" r="10" fill="#c9843a" />
      <circle cx="404" cy="552" r="9" fill={TREAT} />
    </svg>
  )
}

export function SpareTrayVisual({ className, title = 'PawQuest washable spare tray' }: VisualProps) {
  const wells = [
    { x: 146, y: 216 },
    { x: 276, y: 216 },
    { x: 406, y: 216 },
    { x: 146, y: 356 },
    { x: 276, y: 356 },
    { x: 406, y: 356 },
  ]
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <ellipse cx="320" cy="540" rx="220" ry="28" fill={INK} opacity="0.08" />
      <rect x="288" y="128" width="64" height="30" rx="15" fill={TEAL} />
      <rect x="110" y="150" width="420" height="380" rx="44" fill={SAND} stroke="#ded1b8" strokeWidth="3" />
      <rect x="130" y="170" width="380" height="340" rx="30" fill={DECK} />
      {wells.map((w) => (
        <g key={`${w.x}-${w.y}`}>
          <rect x={w.x} y={w.y} width="104" height="112" rx="22" fill={CREAM} stroke="#e3d9c6" strokeWidth="3" />
          <rect x={w.x + 34} y={w.y + 44} width="36" height="8" rx="4" fill="#e3d9c6" />
        </g>
      ))}
      <rect x="230" y="498" width="180" height="12" rx="6" fill={TEAL} opacity="0.55" />
    </svg>
  )
}
