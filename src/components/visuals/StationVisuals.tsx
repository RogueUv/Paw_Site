import { useId } from 'react'

const INK = '#1b1f22'
const CHARCOAL = '#242a2e'
const CREAM = '#f6f1e7'
const SAND = '#efe6d5'
const DECK = '#f1e9da'
const LINE = '#e6dac4'
const TEAL = '#0e9384'
const TEAL_DARK = '#0a6f65'
const TREAT = '#d99544'

interface VisualProps {
  className?: string
  title?: string
}

export function StationTopView({ className, title = 'PawQuest enrichment station viewed from above' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const trackPellets = [
    { x: 428, y: 454 },
    { x: 336, y: 487 },
    { x: 240, y: 470 },
    { x: 166, y: 408 },
  ]
  const hoodHoles = [
    { x: 183, y: 218 },
    { x: 238, y: 158 },
    { x: 320, y: 136 },
    { x: 398, y: 158 },
  ]
  const lids = [
    { x: 413, y: 393, open: false, rot: 0 },
    { x: 227, y: 393, open: false, rot: 0 },
    { x: 227, y: 207, open: true, rot: -14 },
    { x: 413, y: 207, open: false, rot: 0 },
  ]
  const ringTicks = Array.from({ length: 8 }, (_, i) => (i * 360) / 8)

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <filter id={`shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor={INK} floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <ellipse cx="320" cy="558" rx="212" ry="26" fill={INK} opacity="0.08" />
      <g filter={`url(#shadow-${uid})`}>
        <circle cx="320" cy="300" r="240" fill={CHARCOAL} />
        <circle cx="320" cy="300" r="212" fill={DECK} />
        <circle cx="320" cy="300" r="188" fill="none" stroke={LINE} strokeWidth="26" />
        {trackPellets.map((p) => (
          <circle key={`pellet-${p.x}-${p.y}`} cx={p.x} cy={p.y} r="8.5" fill={TREAT} />
        ))}
        <circle cx="497" cy="364" r="16" fill={CHARCOAL} stroke={CREAM} strokeWidth="4" />
        <path
          d="M150 254 A176 176 0 0 1 421 156 L407 176 A152 152 0 0 0 173 261 Z"
          fill={SAND}
          stroke="#ded1b8"
          strokeWidth="2"
        />
        {hoodHoles.map((h) => (
          <g key={`hole-${h.x}-${h.y}`}>
            <circle cx={h.x} cy={h.y} r="10.5" fill={INK} />
            <circle cx={h.x} cy={h.y} r="5" fill="#0b4f49" />
          </g>
        ))}
        <circle
          cx="320"
          cy="300"
          r="132"
          fill="none"
          stroke={TEAL}
          strokeWidth="36"
          strokeDasharray="90 13.67"
        />
        {ringTicks.map((deg) => {
          const rad = (deg * Math.PI) / 180
          const x1 = 320 + Math.cos(rad) * 116
          const y1 = 300 + Math.sin(rad) * 116
          const x2 = 320 + Math.cos(rad) * 148
          const y2 = 300 + Math.sin(rad) * 148
          return (
            <line key={`tick-${deg}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={CREAM} strokeWidth="4" strokeLinecap="round" opacity="0.9" />
          )
        })}
        {lids.map((lid) => (
          <g
            key={`lid-${lid.x}-${lid.y}`}
            transform={`rotate(${lid.rot} ${lid.x} ${lid.y}) translate(${lid.open ? -16 : 0} ${lid.open ? -16 : 0})`}
          >
            {lid.open && <circle cx={lid.x} cy={lid.y} r="17" fill={TREAT} />}
            <rect
              x={lid.x - 33}
              y={lid.y - 33}
              width="66"
              height="66"
              rx="16"
              fill={lid.open ? 'none' : DECK}
              stroke={CHARCOAL}
              strokeWidth="4"
            />
            {!lid.open && <rect x={lid.x - 12} y={lid.y - 3} width="24" height="6" rx="3" fill={CHARCOAL} />}
          </g>
        ))}
        <circle cx="320" cy="300" r="88" fill={DECK} stroke={CHARCOAL} strokeWidth="4" />
        <ellipse cx="320" cy="322" rx="27" ry="21" fill={CHARCOAL} />
        <ellipse cx="283" cy="286" rx="11" ry="13" fill={CHARCOAL} />
        <ellipse cx="306" cy="270" rx="11" ry="13" fill={CHARCOAL} />
        <ellipse cx="334" cy="270" rx="11" ry="13" fill={CHARCOAL} />
        <ellipse cx="357" cy="286" rx="11" ry="13" fill={CHARCOAL} />
      </g>
    </svg>
  )
}

export function StationAngleView({ className, title = 'PawQuest enrichment station at an angle' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const lids = [
    { x: 182, y: 336, rot: -10 },
    { x: 320, y: 284, rot: 0 },
    { x: 458, y: 336, rot: 10 },
  ]
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <filter id={`angle-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor={INK} floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <ellipse cx="320" cy="568" rx="216" ry="24" fill={INK} opacity="0.08" />
      <g filter={`url(#angle-shadow-${uid})`}>
        <ellipse cx="320" cy="498" rx="232" ry="70" fill={CHARCOAL} />
        <rect x="94" y="350" width="452" height="146" fill={DECK} />
        <ellipse cx="320" cy="350" rx="236" ry="94" fill={CREAM} stroke="#e3d9c6" strokeWidth="2" />
        <ellipse cx="320" cy="352" rx="198" ry="76" fill="none" stroke={LINE} strokeWidth="24" />
        <circle cx="484" cy="395" r="15" fill={CHARCOAL} stroke={CREAM} strokeWidth="4" />
        <ellipse cx="238" cy="421" rx="9" ry="6" fill={TREAT} />
        <ellipse cx="174" cy="403" rx="9" ry="6" fill={TREAT} />
        <ellipse cx="134" cy="377" rx="9" ry="6" fill={TREAT} />
        <ellipse cx="320" cy="336" rx="138" ry="52" fill="none" stroke={TEAL} strokeWidth="30" />
        <ellipse cx="320" cy="336" rx="138" ry="52" fill="none" stroke={TEAL_DARK} strokeWidth="30" strokeDasharray="54 26" opacity="0.35" />
        {lids.map((lid) => (
          <g key={`angle-lid-${lid.x}-${lid.y}`} transform={`rotate(${lid.rot} ${lid.x} ${lid.y})`}>
            <rect x={lid.x - 31} y={lid.y - 16} width="62" height="32" rx="12" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
            <rect x={lid.x - 9} y={lid.y - 3} width="18" height="6" rx="3" fill={CHARCOAL} />
          </g>
        ))}
        <ellipse cx="320" cy="326" rx="78" ry="30" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
        <ellipse cx="320" cy="330" rx="16" ry="11" fill={CHARCOAL} />
        <circle cx="303" cy="314" r="5.5" fill={CHARCOAL} />
        <circle cx="314" cy="307" r="5.5" fill={CHARCOAL} />
        <circle cx="328" cy="307" r="5.5" fill={CHARCOAL} />
        <circle cx="339" cy="314" r="5.5" fill={CHARCOAL} />
        <rect x="248" y="414" width="150" height="40" rx="20" fill={INK} />
        <circle cx="276" cy="434" r="11" fill={TREAT} />
        <circle cx="360" cy="434" r="15" fill={TEAL} stroke={TEAL_DARK} strokeWidth="2" />
      </g>
    </svg>
  )
}

export function DuoBundleView({ className, title = 'Two PawQuest stations bundled together' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <filter id={`bundle-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor={INK} floodOpacity="0.16" />
        </filter>
      </defs>
      <rect width="640" height="640" rx="36" fill={CREAM} />
      <ellipse cx="215" cy="472" rx="150" ry="22" fill={INK} opacity="0.08" />
      <ellipse cx="440" cy="500" rx="160" ry="24" fill={INK} opacity="0.08" />
      <g filter={`url(#bundle-shadow-${uid})`}>
        <g>
          <circle cx="215" cy="330" r="140" fill={CHARCOAL} />
          <circle cx="215" cy="330" r="120" fill={DECK} />
          <circle cx="215" cy="330" r="76" fill="none" stroke={TEAL} strokeWidth="22" strokeDasharray="44 12" />
          <circle cx="215" cy="330" r="48" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
          <ellipse cx="215" cy="338" rx="13" ry="10" fill={CHARCOAL} />
          <circle cx="197" cy="320" r="5" fill={CHARCOAL} />
          <circle cx="207" cy="313" r="5" fill={CHARCOAL} />
          <circle cx="223" cy="313" r="5" fill={CHARCOAL} />
          <circle cx="233" cy="320" r="5" fill={CHARCOAL} />
        </g>
        <g>
          <circle cx="430" cy="350" r="152" fill={CHARCOAL} />
          <circle cx="430" cy="350" r="130" fill={DECK} />
          <circle cx="430" cy="350" r="82" fill="none" stroke={TEAL} strokeWidth="24" strokeDasharray="48 13" />
          <circle cx="430" cy="350" r="52" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
          <ellipse cx="430" cy="359" rx="14" ry="11" fill={CHARCOAL} />
          <circle cx="411" cy="339" r="5.5" fill={CHARCOAL} />
          <circle cx="421" cy="331" r="5.5" fill={CHARCOAL} />
          <circle cx="439" cy="331" r="5.5" fill={CHARCOAL} />
          <circle cx="449" cy="339" r="5.5" fill={CHARCOAL} />
          <rect x="500" y="440" width="86" height="46" rx="16" fill={SAND} stroke={CHARCOAL} strokeWidth="3" transform="rotate(-8 543 463)" />
        </g>
      </g>
    </svg>
  )
}
