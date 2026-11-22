import { useId } from 'react'

const INK = '#1b1f22'
const CHARCOAL = '#242a2e'
const CREAM = '#f6f1e7'
const DECK = '#f4ecdd'
const TEAL = '#0e9384'
const TEAL_DARK = '#0a6f65'
const TEAL_LIGHT = '#28b7a7'
const TREAT = '#d99544'
const SLATE = '#5b6469'

interface VisualProps {
  className?: string
  title?: string
}

function TreatDot({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="3" rx="10" ry="7" fill={INK} opacity="0.2" />
      <ellipse rx="9" ry="7" fill={TREAT} />
      <ellipse cx="-2.5" cy="-2" rx="3.5" ry="2.3" fill="#f4cc95" opacity="0.9" />
    </g>
  )
}

function DogPaw({ x, y, scale = 1, rotation = 0 }: { x: number; y: number; scale?: number; rotation?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <ellipse cx="0" cy="20" rx="35" ry="27" fill={CHARCOAL} />
      <ellipse cx="-28" cy="-5" rx="14" ry="19" fill={CHARCOAL} />
      <ellipse cx="-10" cy="-22" rx="14" ry="20" fill={CHARCOAL} />
      <ellipse cx="11" cy="-23" rx="14" ry="20" fill={CHARCOAL} />
      <ellipse cx="30" cy="-5" rx="14" ry="19" fill={CHARCOAL} />
      <ellipse cx="0" cy="21" rx="21" ry="15" fill="#3c464c" opacity="0.75" />
      <ellipse cx="-28" cy="-8" rx="6" ry="8" fill="#4a555c" opacity="0.7" />
      <ellipse cx="-10" cy="-25" rx="6" ry="8" fill="#4a555c" opacity="0.7" />
      <ellipse cx="11" cy="-26" rx="6" ry="8" fill="#4a555c" opacity="0.7" />
      <ellipse cx="30" cy="-8" rx="6" ry="8" fill="#4a555c" opacity="0.7" />
    </g>
  )
}

function Snout({ x, y, scale = 1, rotation = 0 }: { x: number; y: number; scale?: number; rotation?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <path d="M-92 -42 C-56 -78 24 -80 76 -42 C110 -16 106 38 62 62 C18 84 -54 74 -92 40 C-116 18 -114 -20 -92 -42 Z" fill={CHARCOAL} />
      <path d="M-76 -28 C-42 -56 18 -58 58 -30" fill="none" stroke="#566168" strokeWidth="9" strokeLinecap="round" opacity="0.75" />
      <ellipse cx="46" cy="8" rx="31" ry="24" fill={INK} />
      <ellipse cx="37" cy="0" rx="10" ry="7" fill="#59636a" opacity="0.65" />
      <path d="M47 31 C31 48 7 51 -16 43" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M-85 -4 C-126 -15 -151 -35 -168 -57" fill="none" stroke={SLATE} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      <path d="M-88 12 C-132 9 -164 2 -187 -10" fill="none" stroke={SLATE} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      <path d="M-84 27 C-124 34 -154 44 -176 58" fill="none" stroke={SLATE} strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      <circle cx="-43" cy="-37" r="8" fill={INK} />
      <circle cx="-45" cy="-40" r="2.5" fill="#ffffff" opacity="0.8" />
    </g>
  )
}

export function ScentHuntVisual({ className, title = 'Scent Hunt activity detail' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const ports = [
    { x: 142, y: 300 },
    { x: 262, y: 300 },
    { x: 382, y: 300 },
    { x: 502, y: 300 },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`scent-bg-${uid}`} cx="50%" cy="36%" r="74%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`scent-hood-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#fbf5ea" />
          <stop offset="100%" stopColor="#d8c9ad" />
        </linearGradient>
        <filter id={`scent-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor={INK} floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#scent-bg-${uid})`} />
      <ellipse cx="320" cy="516" rx="238" ry="34" fill={INK} opacity="0.1" />

      <g filter={`url(#scent-shadow-${uid})`}>
        <rect x="72" y="144" width="496" height="310" rx="86" fill={`url(#scent-hood-${uid})`} stroke="#c8b896" strokeWidth="4" />
        <path d="M112 214 C178 156 274 132 368 142" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" opacity="0.45" />
        <rect x="96" y="174" width="448" height="54" rx="27" fill="#ffffff" opacity="0.2" />

        {ports.map((port, index) => (
          <g key={`scent-port-${index}`}>
            <rect x={port.x - 34} y={port.y - 30} width="68" height="60" rx="22" fill="#d4c4a4" stroke="#b9a887" strokeWidth="3" />
            <ellipse cx={port.x} cy={port.y} rx="22" ry="18" fill={INK} />
            <ellipse cx={port.x} cy={port.y + 2} rx="13" ry="10" fill="#0b4f49" />
            <ellipse cx={port.x} cy={port.y - 1} rx="7" ry="5" fill="#16766c" opacity="0.8" />
            {index === 2 && <TreatDot x={port.x + 3} y={port.y + 3} scale={0.8} />}
          </g>
        ))}

        {[0, 1, 2].map((index) => (
          <path
            key={`scent-line-${index}`}
            d={`M${468 - index * 26} ${430 - index * 8} C${424 - index * 18} ${390 - index * 16} ${ports[index + 1].x + 24} ${362} ${ports[index + 1].x} ${ports[index + 1].y + 24}`}
            fill="none"
            stroke={TEAL_DARK}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="3 15"
            opacity="0.7"
          />
        ))}

        <path d="M94 430 H546" stroke="#c4b393" strokeWidth="4" opacity="0.65" />
        <path d="M116 447 H524" stroke="#ffffff" strokeWidth="5" opacity="0.4" />

        <g transform="translate(458 506) rotate(-12)">
          <Snout x={0} y={0} scale={0.76} />
        </g>

        <text
          x="320"
          y="575"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          FOLLOW THE SCENT
        </text>
        <TreatDot x={116} y={522} scale={0.75} />
        <TreatDot x={168} y={548} scale={0.6} />
      </g>
    </svg>
  )
}

export function PawRotateVisual({ className, title = 'Paw and Rotate activity detail' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const lids = [
    { x: 320, y: 164, rotation: 0, open: false },
    { x: 486, y: 334, rotation: 90, open: true },
    { x: 320, y: 504, rotation: 180, open: false },
    { x: 154, y: 334, rotation: 270, open: false },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`rotate-bg-${uid}`} cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`rotate-ring-${uid}`} x1="14%" y1="8%" x2="86%" y2="92%">
          <stop offset="0%" stopColor={TEAL_LIGHT} />
          <stop offset="50%" stopColor={TEAL} />
          <stop offset="100%" stopColor={TEAL_DARK} />
        </linearGradient>
        <filter id={`rotate-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor={INK} floodOpacity="0.23" />
        </filter>
        <marker id={`rotate-arrow-${uid}`} markerWidth="12" markerHeight="12" refX="8" refY="6" orient="auto">
          <path d="M1 1 L10 6 L1 11 Z" fill={TEAL_DARK} />
        </marker>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#rotate-bg-${uid})`} />
      <ellipse cx="320" cy="566" rx="218" ry="26" fill={INK} opacity="0.1" />

      <g filter={`url(#rotate-shadow-${uid})`}>
        <circle cx="320" cy="334" r="224" fill={CHARCOAL} />
        <circle cx="320" cy="334" r="208" fill={DECK} stroke="#d4c5a8" strokeWidth="4" />
        <circle cx="320" cy="334" r="190" fill="none" stroke="#8f806a" strokeWidth="24" opacity="0.3" />
        <circle cx="320" cy="334" r="190" fill="none" stroke="#f8f2e7" strokeWidth="12" />

        <circle cx="320" cy="334" r="146" fill="none" stroke="#0b3f3b" strokeWidth="50" opacity="0.3" />
        <circle cx="320" cy="334" r="146" fill="none" stroke={`url(#rotate-ring-${uid})`} strokeWidth="44" />
        <circle cx="320" cy="334" r="166" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
        <circle cx="320" cy="334" r="126" fill="none" stroke={TEAL_DARK} strokeWidth="4" opacity="0.55" />

        {[0, 90, 180, 270].map((angle) => {
          const radians = ((angle - 90) * Math.PI) / 180
          return (
            <line
              key={`rotate-seam-${angle}`}
              x1={320 + Math.cos(radians) * 126}
              y1={334 + Math.sin(radians) * 126}
              x2={320 + Math.cos(radians) * 166}
              y2={334 + Math.sin(radians) * 166}
              stroke="#f7f2e8"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )
        })}

        {lids.map((lid, index) => (
          <g key={`rotate-lid-${index}`} transform={`rotate(${lid.rotation} ${lid.x} ${lid.y})`}>
            {lid.open ? (
              <>
                <rect x={lid.x - 38} y={lid.y - 26} width="76" height="52" rx="18" fill="#082f2c" opacity="0.78" />
                <TreatDot x={lid.x + 5} y={lid.y + 3} scale={1.05} />
                <rect
                  x={lid.x - 44}
                  y={lid.y - 50}
                  width="88"
                  height="34"
                  rx="14"
                  fill={DECK}
                  stroke={CHARCOAL}
                  strokeWidth="3"
                  transform={`rotate(-18 ${lid.x} ${lid.y - 32})`}
                />
              </>
            ) : (
              <>
                <rect x={lid.x - 35} y={lid.y - 26} width="70" height="52" rx="18" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
                <rect x={lid.x - 13} y={lid.y - 4} width="26" height="8" rx="4" fill={CHARCOAL} />
                <rect x={lid.x - 27} y={lid.y - 20} width="54" height="4" rx="2" fill="#ffffff" opacity="0.55" />
              </>
            )}
          </g>
        ))}

        <circle cx="320" cy="334" r="78" fill={DECK} stroke={CHARCOAL} strokeWidth="4" />
        <circle cx="320" cy="334" r="68" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.55" />
        <PawEmblemInline x={320} y={332} scale={1.5} />

        <path
          d="M166 188 A210 210 0 0 1 512 248"
          fill="none"
          stroke={TEAL_DARK}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="4 16"
          markerEnd={`url(#rotate-arrow-${uid})`}
          opacity="0.8"
        />

        <g transform="translate(486 154) rotate(18)">
          <DogPaw x={0} y={0} scale={0.86} rotation={0} />
        </g>

        <text
          x="320"
          y="592"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          TURN TO REVEAL
        </text>
      </g>
    </svg>
  )
}

function PawEmblemInline({ x, y, scale = 1, fill = CHARCOAL }: { x: number; y: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
      <ellipse cy="10" rx="15" ry="12" />
      <ellipse cx="-13" cy="-5" rx="6.5" ry="8" />
      <ellipse cx="-4.5" cy="-12" rx="6.5" ry="8.5" />
      <ellipse cx="5" cy="-12" rx="6.5" ry="8.5" />
      <ellipse cx="13.5" cy="-5" rx="6.5" ry="8" />
    </g>
  )
}

export function SlideSolveVisual({ className, title = 'Slide and Solve activity detail' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`slide-bg-${uid}`} cx="50%" cy="40%" r="74%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`slide-panel-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="100%" stopColor="#d9ccb3" />
        </linearGradient>
        <linearGradient id={`slide-knob-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={TEAL_LIGHT} />
          <stop offset="100%" stopColor={TEAL_DARK} />
        </linearGradient>
        <filter id={`slide-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor={INK} floodOpacity="0.23" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#slide-bg-${uid})`} />
      <ellipse cx="320" cy="548" rx="244" ry="32" fill={INK} opacity="0.1" />

      <g filter={`url(#slide-shadow-${uid})`}>
        <rect x="58" y="178" width="524" height="300" rx="78" fill={CHARCOAL} />
        <rect x="76" y="196" width="488" height="264" rx="62" fill={`url(#slide-panel-${uid})`} stroke="#cbbda2" strokeWidth="4" />
        <path d="M124 248 H516" stroke="#ffffff" strokeWidth="8" opacity="0.42" strokeLinecap="round" />

        <rect x="124" y="278" width="392" height="94" rx="47" fill="#20272b" />
        <rect x="140" y="292" width="360" height="66" rx="33" fill="#0d1214" opacity="0.9" />
        <rect x="154" y="304" width="332" height="42" rx="21" fill="#566168" opacity="0.5" />

        <circle cx="220" cy="325" r="34" fill={CREAM} stroke={CHARCOAL} strokeWidth="4" />
        <TreatDot x={220} y={326} scale={1.15} />
        <circle cx="354" cy="325" r="34" fill={CREAM} stroke={CHARCOAL} strokeWidth="4" />
        <TreatDot x={354} y={326} scale={1.15} />

        <g transform="translate(452 325)">
          <rect x="-56" y="-48" width="112" height="96" rx="38" fill={`url(#slide-knob-${uid})`} stroke={TEAL_DARK} strokeWidth="4" />
          <rect x="-25" y="-22" width="8" height="44" rx="4" fill="#e9fbf7" opacity="0.9" />
          <rect x="-7" y="-22" width="8" height="44" rx="4" fill="#e9fbf7" opacity="0.9" />
          <rect x="11" y="-22" width="8" height="44" rx="4" fill="#e9fbf7" opacity="0.9" />
          <path d="M-74 0 H-100" stroke={SLATE} strokeWidth="5" strokeLinecap="round" strokeDasharray="3 13" />
          <path d="M-100 0 l12 -9 l2 16 z" fill={SLATE} />
        </g>

        <rect x="154" y="414" width="150" height="30" rx="15" fill="#d7cab1" />
        <rect x="170" y="422" width="66" height="14" rx="7" fill={TEAL} />
        <rect x="244" y="422" width="44" height="14" rx="7" fill={CHARCOAL} opacity="0.75" />

        <g transform="translate(128 164) rotate(-14)">
          <DogPaw x={0} y={0} scale={0.82} />
        </g>

        <text
          x="320"
          y="548"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          SLIDE TO UNCOVER
        </text>
        <TreatDot x={520} y={500} scale={0.72} />
        <TreatDot x={118} y={512} scale={0.58} />
      </g>
    </svg>
  )
}

export function TreatEscapeVisual({ className, title = 'Treat Escape activity detail' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const path = 'M126 176 H420 A76 76 0 0 1 420 328 H224 A76 76 0 0 0 224 480 H470'
  const pellets = [
    { x: 174, y: 176 },
    { x: 318, y: 176 },
    { x: 470, y: 252 },
    { x: 344, y: 328 },
    { x: 170, y: 404 },
    { x: 340, y: 480 },
    { x: 478, y: 480 },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`track-bg-${uid}`} cx="50%" cy="40%" r="74%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`track-groove-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#d8cab0" />
          <stop offset="100%" stopColor="#b8a788" />
        </linearGradient>
        <filter id={`track-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor={INK} floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#track-bg-${uid})`} />
      <ellipse cx="320" cy="548" rx="238" ry="32" fill={INK} opacity="0.1" />

      <g filter={`url(#track-shadow-${uid})`}>
        <rect x="72" y="104" width="496" height="430" rx="92" fill={DECK} stroke="#cbbda2" strokeWidth="4" />
        <path d={path} fill="none" stroke={`url(#track-groove-${uid})`} strokeWidth="86" strokeLinecap="round" />
        <path d={path} fill="none" stroke="#8b7b64" strokeWidth="66" strokeLinecap="round" opacity="0.55" />
        <path d={path} fill="none" stroke="#f8f2e7" strokeWidth="52" strokeLinecap="round" />
        <path d={path} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity="0.18" />

        {pellets.map((pellet, index) => (
          <TreatDot key={`track-pellet-${index}`} x={pellet.x} y={pellet.y} scale={index === 2 ? 1.05 : 0.9} />
        ))}

        <g transform="translate(472 434)">
          <rect x="-34" y="-58" width="68" height="116" rx="30" fill={CHARCOAL} />
          <rect x="-22" y="-44" width="44" height="88" rx="20" fill="#111719" />
          <rect x="-12" y="-30" width="8" height="60" rx="4" fill={TEAL} />
          <rect x="4" y="-30" width="8" height="60" rx="4" fill={TEAL} />
          <path d="M0 -74 V-98" stroke={SLATE} strokeWidth="5" strokeLinecap="round" strokeDasharray="3 12" />
          <path d="M0 -98 l-9 14 h18 z" fill={SLATE} />
        </g>

        <g transform="translate(124 520) rotate(8)">
          <Snout x={0} y={0} scale={0.62} />
        </g>

        <rect x="112" y="126" width="150" height="34" rx="17" fill="#ffffff" opacity="0.7" />
        <text
          x="187"
          y="148"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2"
          fill={SLATE}
        >
          ENCLOSED TRACK
        </text>
        <text
          x="320"
          y="594"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          REWARDS ARRIVE ONE BY ONE
        </text>
      </g>
    </svg>
  )
}

export function SnackPouchVisual({ className, title = 'PawQuest Snack Blend refill pouch' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`pouch-bg-${uid}`} cx="50%" cy="38%" r="74%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`pouch-body-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#fff8ec" />
          <stop offset="55%" stopColor="#eadbc0" />
          <stop offset="100%" stopColor="#cfb994" />
        </linearGradient>
        <filter id={`pouch-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor={INK} floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#pouch-bg-${uid})`} />
      <ellipse cx="320" cy="552" rx="174" ry="28" fill={INK} opacity="0.11" />

      <g filter={`url(#pouch-shadow-${uid})`}>
        <rect x="216" y="86" width="208" height="54" rx="18" fill="#d6c5a5" stroke="#b9a786" strokeWidth="3" />
        <path d="M204 130 H436 L454 500 C456 534 424 558 320 558 C216 558 184 534 186 500 Z" fill={`url(#pouch-body-${uid})`} stroke="#c3af8b" strokeWidth="4" />
        <path d="M222 150 H418" stroke="#ffffff" strokeWidth="7" opacity="0.55" strokeLinecap="round" />
        <rect x="198" y="244" width="244" height="146" fill={TEAL} />
        <path d="M198 244 H442 V270 C390 294 250 294 198 270 Z" fill={TEAL_LIGHT} opacity="0.45" />
        <g transform="translate(320 316) scale(1.45)">
          <PawEmblemInline x={0} y={0} scale={1} fill={CREAM} />
        </g>
        <text
          x="320"
          y="438"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="36"
          fontWeight="700"
          fill={CHARCOAL}
          letterSpacing="0.5"
        >
          PawQuest
        </text>
        <text
          x="320"
          y="476"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="16"
          fontWeight="700"
          fill={SLATE}
          letterSpacing="5"
        >
          SNACK BLEND
        </text>
        <path d="M246 512 H394" stroke={CHARCOAL} strokeWidth="3" opacity="0.35" />
        <text
          x="320"
          y="532"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="11"
          fontWeight="700"
          fill={SLATE}
          letterSpacing="2"
        >
          150 g · RESEALABLE
        </text>

        <TreatDot x={252} y={574} scale={0.82} />
        <TreatDot x={300} y={592} scale={0.68} />
        <TreatDot x={350} y={574} scale={0.78} />
        <TreatDot x={398} y={590} scale={0.64} />
        <TreatDot x={438} y={568} scale={0.58} />
      </g>
    </svg>
  )
}

export function SpareTrayVisual({ className, title = 'PawQuest washable spare tray' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const wells = [
    { x: 142, y: 214 },
    { x: 272, y: 214 },
    { x: 402, y: 214 },
    { x: 142, y: 356 },
    { x: 272, y: 356 },
    { x: 402, y: 356 },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`tray-bg-${uid}`} cx="50%" cy="38%" r="74%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`tray-body-${uid}`} x1="12%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="55%" stopColor="#eadcc3" />
          <stop offset="100%" stopColor="#cbb896" />
        </linearGradient>
        <filter id={`tray-shadow-${uid}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor={INK} floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#tray-bg-${uid})`} />
      <ellipse cx="320" cy="554" rx="224" ry="30" fill={INK} opacity="0.11" />

      <g filter={`url(#tray-shadow-${uid})`}>
        <rect x="92" y="132" width="456" height="412" rx="56" fill={`url(#tray-body-${uid})`} stroke="#c3af8b" strokeWidth="4" />
        <rect x="118" y="158" width="404" height="360" rx="38" fill="#f7f1e6" stroke="#d4c5a8" strokeWidth="3" />
        <rect x="268" y="108" width="104" height="48" rx="24" fill={TEAL} />
        <rect x="292" y="121" width="56" height="18" rx="9" fill="#e9fbf7" opacity="0.75" />

        {wells.map((well, index) => (
          <g key={`well-${index}`}>
            <rect x={well.x} y={well.y} width="96" height="112" rx="24" fill="#e5d8c1" stroke="#c5b392" strokeWidth="3" />
            <rect x={well.x + 10} y={well.y + 10} width="76" height="92" rx="17" fill="#fbf7ef" />
            <rect x={well.x + 31} y={well.y + 48} width="34" height="8" rx="4" fill="#d6c7aa" />
            <circle cx={well.x + 78} cy={well.y + 20} r="5" fill={TEAL} opacity="0.7" />
          </g>
        ))}

        <rect x="194" y="510" width="252" height="16" rx="8" fill={TEAL} opacity="0.7" />
        <path d="M138 186 H502" stroke="#ffffff" strokeWidth="7" opacity="0.5" strokeLinecap="round" />
        <path
          d="M474 184 C500 196 512 220 510 246"
          fill="none"
          stroke={TEAL_DARK}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="3 13"
        />
        <path d="M510 246 l-10 -13 l17 -1 z" fill={TEAL_DARK} />
        <text
          x="320"
          y="592"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          LIFT · WASH · DRY
        </text>
      </g>
    </svg>
  )
}
