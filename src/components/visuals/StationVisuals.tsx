import { useId } from 'react'

const INK = '#1b1f22'
const CHARCOAL = '#242a2e'
const CREAM = '#f6f1e7'
const SAND = '#efe6d5'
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

function annularSector(
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  startAngle: number,
  endAngle: number,
): string {
  const point = (radius: number, angle: number) => {
    const radians = ((angle - 90) * Math.PI) / 180
    return {
      x: cx + Math.cos(radians) * radius,
      y: cy + Math.sin(radians) * radius,
    }
  }
  const outerStart = point(outer, startAngle)
  const outerEnd = point(outer, endAngle)
  const innerEnd = point(inner, endAngle)
  const innerStart = point(inner, startAngle)
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outer} ${outer} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${inner} ${inner} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    'Z',
  ].join(' ')
}

function PawEmblem({ x, y, scale = 1, fill = CHARCOAL }: { x: number; y: number; scale?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
      <ellipse cx="0" cy="10" rx="15" ry="12" />
      <ellipse cx="-13" cy="-5" rx="6.5" ry="8" />
      <ellipse cx="-4.5" cy="-12" rx="6.5" ry="8.5" />
      <ellipse cx="5" cy="-12" rx="6.5" ry="8.5" />
      <ellipse cx="13.5" cy="-5" rx="6.5" ry="8" />
    </g>
  )
}

export function StationTopView({ className, title = 'PawQuest enrichment station viewed from above' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const hood = annularSector(320, 305, 148, 214, -155, -70)
  const hoodHighlight = annularSector(320, 305, 158, 204, -147, -80)
  const scentPorts = [-142, -121, -100, -79].map((angle) => {
    const radians = ((angle - 90) * Math.PI) / 180
    return { x: 320 + Math.cos(radians) * 181, y: 305 + Math.sin(radians) * 181, angle }
  })
  const trackTreats = [-38, -8, 24, 58, 94, 132, 168, 204].map((angle) => {
    const radians = ((angle - 90) * Math.PI) / 180
    return { x: 320 + Math.cos(radians) * 231, y: 305 + Math.sin(radians) * 231 }
  })
  const lids = [
    { x: 320, y: 174, rotation: 0, open: false },
    { x: 451, y: 305, rotation: 90, open: true },
    { x: 320, y: 436, rotation: 180, open: false },
    { x: 189, y: 305, rotation: 270, open: false },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`top-bg-${uid}`} cx="50%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`shell-${uid}`} x1="18%" y1="8%" x2="82%" y2="92%">
          <stop offset="0%" stopColor="#3b4449" />
          <stop offset="45%" stopColor="#20262a" />
          <stop offset="100%" stopColor="#101416" />
        </linearGradient>
        <linearGradient id={`deck-${uid}`} x1="20%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="55%" stopColor="#f3ead9" />
          <stop offset="100%" stopColor="#e8dcc6" />
        </linearGradient>
        <linearGradient id={`ring-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={TEAL_LIGHT} />
          <stop offset="52%" stopColor={TEAL} />
          <stop offset="100%" stopColor={TEAL_DARK} />
        </linearGradient>
        <linearGradient id={`hood-${uid}`} x1="15%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#f8f1e4" />
          <stop offset="100%" stopColor="#ddd0b7" />
        </linearGradient>
        <filter id={`product-shadow-${uid}`} x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow dx="0" dy="24" stdDeviation="24" floodColor={INK} floodOpacity="0.24" />
        </filter>
        <filter id={`inner-shadow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="blur" />
          <feOffset dy="7" result="offset" />
          <feComposite in="SourceGraphic" in2="offset" operator="over" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#top-bg-${uid})`} />
      <ellipse cx="320" cy="574" rx="218" ry="30" fill={INK} opacity="0.1" />

      <g filter={`url(#product-shadow-${uid})`}>
        <circle cx="320" cy="305" r="258" fill={`url(#shell-${uid})`} />
        <circle cx="320" cy="305" r="247" fill="none" stroke="#59636a" strokeWidth="2" opacity="0.65" />
        <circle cx="320" cy="305" r="238" fill={`url(#deck-${uid})`} />
        <circle cx="320" cy="305" r="226" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.55" />

        <circle cx="320" cy="305" r="216" fill="none" stroke="#cbbda2" strokeWidth="7" opacity="0.55" />
        <circle cx="320" cy="305" r="204" fill="none" stroke="#8f806a" strokeWidth="24" opacity="0.28" />
        <circle cx="320" cy="305" r="204" fill="none" stroke="#f8f2e7" strokeWidth="13" />
        <circle cx="320" cy="305" r="204" fill="none" stroke={INK} strokeWidth="3" opacity="0.2" />

        {trackTreats.map((treat, index) => (
          <g key={`track-treat-${index}`}>
            <ellipse cx={treat.x} cy={treat.y + 3} rx="9" ry="7" fill={INK} opacity="0.2" />
            <ellipse cx={treat.x} cy={treat.y} rx="8.5" ry="7" fill={TREAT} />
            <ellipse cx={treat.x - 2} cy={treat.y - 2} rx="3" ry="2" fill="#f1c184" opacity="0.85" />
          </g>
        ))}

        <path d={hood} fill={`url(#hood-${uid})`} stroke="#cbbda2" strokeWidth="3" />
        <path d={hoodHighlight} fill="#ffffff" opacity="0.3" />
        {scentPorts.map((port, index) => (
          <g key={`scent-${index}`} transform={`rotate(${port.angle + 90} ${port.x} ${port.y})`}>
            <rect x={port.x - 16} y={port.y - 13} width="32" height="26" rx="10" fill="#d7c9ae" />
            <ellipse cx={port.x} cy={port.y} rx="11" ry="9" fill={INK} />
            <ellipse cx={port.x} cy={port.y + 1} rx="6.5" ry="5" fill="#0b4f49" />
            {index === 1 && <ellipse cx={port.x + 2} cy={port.y + 2} rx="4" ry="3.2" fill={TREAT} />}
          </g>
        ))}

        <circle cx="320" cy="305" r="132" fill="none" stroke="#0b3f3b" strokeWidth="50" opacity="0.32" />
        <circle cx="320" cy="305" r="132" fill="none" stroke={`url(#ring-${uid})`} strokeWidth="44" />
        <circle cx="320" cy="305" r="151" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.42" />
        <circle cx="320" cy="305" r="113" fill="none" stroke={TEAL_DARK} strokeWidth="4" opacity="0.55" />

        {[0, 90, 180, 270].map((angle) => {
          const radians = ((angle - 90) * Math.PI) / 180
          return (
            <line
              key={`ring-seam-${angle}`}
              x1={320 + Math.cos(radians) * 112}
              y1={305 + Math.sin(radians) * 112}
              x2={320 + Math.cos(radians) * 152}
              y2={305 + Math.sin(radians) * 152}
              stroke="#f7f2e8"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.9"
            />
          )
        })}

        {lids.map((lid, index) => (
          <g key={`lid-${index}`} transform={`rotate(${lid.rotation} ${lid.x} ${lid.y})`}>
            {lid.open ? (
              <>
                <rect x={lid.x - 37} y={lid.y - 25} width="74" height="50" rx="18" fill="#082f2c" opacity="0.75" />
                <ellipse cx={lid.x + 4} cy={lid.y + 3} rx="12" ry="9" fill={TREAT} />
                <rect
                  x={lid.x - 42}
                  y={lid.y - 48}
                  width="84"
                  height="34"
                  rx="14"
                  fill={DECK}
                  stroke={CHARCOAL}
                  strokeWidth="3"
                  transform={`rotate(-18 ${lid.x} ${lid.y - 30})`}
                />
              </>
            ) : (
              <>
                <rect x={lid.x - 34} y={lid.y - 25} width="68" height="50" rx="17" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
                <rect x={lid.x - 13} y={lid.y - 4} width="26" height="8" rx="4" fill={CHARCOAL} />
                <rect x={lid.x - 27} y={lid.y - 19} width="54" height="4" rx="2" fill="#ffffff" opacity="0.55" />
              </>
            )}
          </g>
        ))}

        <rect x="366" y="374" width="146" height="74" rx="24" fill="#d9ccb4" stroke="#b9a98d" strokeWidth="3" />
        <rect x="378" y="387" width="122" height="48" rx="17" fill="#8d7f6b" opacity="0.5" />
        <rect x="389" y="397" width="100" height="28" rx="12" fill="#f7f1e6" />
        <rect x="404" y="403" width="48" height="17" rx="8" fill={TEAL} />
        <rect x="458" y="403" width="21" height="17" rx="8" fill={CHARCOAL} />
        <circle cx="470" cy="446" r="6" fill={CHARCOAL} opacity="0.65" />

        <circle cx="320" cy="305" r="76" fill={`url(#deck-${uid})`} stroke={CHARCOAL} strokeWidth="4" />
        <circle cx="320" cy="305" r="67" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.6" />
        <PawEmblem x={320} y={303} scale={1.45} />
        <text
          x="320"
          y="354"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="12"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          PAWQUEST
        </text>

        <text
          x="181"
          y="145"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2"
          fill={SLATE}
          transform="rotate(-34 181 145)"
        >
          SCENT
        </text>
        <text
          x="477"
          y="474"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2"
          fill={SLATE}
          transform="rotate(24 477 474)"
        >
          SLIDE
        </text>
        <text
          x="320"
          y="555"
          textAnchor="middle"
          fontFamily="DM Sans, Manrope, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="3"
          fill={SLATE}
        >
          TREAT TRACK
        </text>

        <path d="M145 430 A218 218 0 0 0 489 447" fill="none" stroke={TEAL_DARK} strokeWidth="3" strokeDasharray="3 13" opacity="0.7" />
        <path d="M485 449 l-12 -10 l2 14 z" fill={TEAL_DARK} opacity="0.75" />
      </g>
    </svg>
  )
}

export function StationAngleView({ className, title = 'PawQuest enrichment station at an angle' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  const trackTreats = [
    { x: 144, y: 364 },
    { x: 185, y: 414 },
    { x: 251, y: 447 },
    { x: 334, y: 454 },
    { x: 421, y: 434 },
    { x: 487, y: 392 },
    { x: 512, y: 345 },
  ]

  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`angle-bg-${uid}`} cx="52%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`angle-shell-${uid}`} x1="20%" y1="0%" x2="75%" y2="100%">
          <stop offset="0%" stopColor="#414a50" />
          <stop offset="42%" stopColor="#23292d" />
          <stop offset="100%" stopColor="#0e1214" />
        </linearGradient>
        <linearGradient id={`angle-deck-${uid}`} x1="18%" y1="4%" x2="82%" y2="96%">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="55%" stopColor="#f2e9d8" />
          <stop offset="100%" stopColor="#ded1b9" />
        </linearGradient>
        <linearGradient id={`angle-ring-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor={TEAL_LIGHT} />
          <stop offset="50%" stopColor={TEAL} />
          <stop offset="100%" stopColor={TEAL_DARK} />
        </linearGradient>
        <filter id={`angle-shadow-${uid}`} x="-35%" y="-35%" width="170%" height="185%">
          <feDropShadow dx="0" dy="26" stdDeviation="24" floodColor={INK} floodOpacity="0.26" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#angle-bg-${uid})`} />
      <ellipse cx="320" cy="554" rx="232" ry="34" fill={INK} opacity="0.12" />

      <g filter={`url(#angle-shadow-${uid})`}>
        <path
          d="M104 366 C104 333 158 314 320 314 C482 314 536 333 536 366 L536 467 C536 520 454 554 320 554 C186 554 104 520 104 467 Z"
          fill={`url(#angle-shell-${uid})`}
        />
        <path
          d="M126 454 C176 497 245 516 320 516 C395 516 465 497 514 454 L514 474 C514 514 447 540 320 540 C193 540 126 514 126 474 Z"
          fill="#0a0d0f"
          opacity="0.45"
        />
        <ellipse cx="320" cy="354" rx="220" ry="111" fill="#59636a" />
        <ellipse cx="320" cy="350" rx="213" ry="104" fill={`url(#angle-deck-${uid})`} stroke="#d4c5a9" strokeWidth="3" />
        <ellipse cx="320" cy="350" rx="198" ry="92" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.55" />

        <ellipse cx="320" cy="350" rx="188" ry="84" fill="none" stroke="#8f806a" strokeWidth="23" opacity="0.32" />
        <ellipse cx="320" cy="350" rx="188" ry="84" fill="none" stroke="#f8f2e7" strokeWidth="12" />
        <ellipse cx="320" cy="350" rx="188" ry="84" fill="none" stroke={INK} strokeWidth="2.5" opacity="0.22" />

        {trackTreats.map((treat, index) => (
          <g key={`angle-treat-${index}`}>
            <ellipse cx={treat.x} cy={treat.y + 3} rx="8" ry="5.5" fill={INK} opacity="0.2" />
            <ellipse cx={treat.x} cy={treat.y} rx="8" ry="6" fill={TREAT} />
            <ellipse cx={treat.x - 2} cy={treat.y - 1.5} rx="2.7" ry="1.8" fill="#f3c88f" />
          </g>
        ))}

        <path
          d="M128 338 C149 300 207 270 286 260 L305 318 C245 331 203 357 177 394 C151 382 134 361 128 338 Z"
          fill="#e7dbc4"
          stroke="#c7b797"
          strokeWidth="3"
        />
        <path d="M145 332 C171 299 216 279 270 271" fill="none" stroke="#ffffff" strokeWidth="8" opacity="0.42" strokeLinecap="round" />
        {[
          { x: 176, y: 337, r: -25 },
          { x: 215, y: 310, r: -18 },
          { x: 257, y: 291, r: -11 },
        ].map((port, index) => (
          <g key={`angle-port-${index}`} transform={`rotate(${port.r} ${port.x} ${port.y})`}>
            <rect x={port.x - 15} y={port.y - 12} width="30" height="24" rx="10" fill="#d2c3a6" />
            <ellipse cx={port.x} cy={port.y} rx="10.5" ry="8.5" fill={INK} />
            <ellipse cx={port.x} cy={port.y + 1} rx="6" ry="4.5" fill="#0b4f49" />
            {index === 1 && <ellipse cx={port.x + 2} cy={port.y + 1} rx="3.5" ry="2.6" fill={TREAT} />}
          </g>
        ))}

        <ellipse cx="320" cy="338" rx="137" ry="58" fill="none" stroke="#0b3f3b" strokeWidth="45" opacity="0.3" />
        <ellipse cx="320" cy="338" rx="137" ry="58" fill="none" stroke={`url(#angle-ring-${uid})`} strokeWidth="40" />
        <ellipse cx="320" cy="338" rx="155" ry="67" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
        <ellipse cx="320" cy="338" rx="119" ry="48" fill="none" stroke={TEAL_DARK} strokeWidth="4" opacity="0.5" />

        {[
          { x: 320, y: 286, rot: 0, open: false },
          { x: 447, y: 338, rot: 90, open: true },
          { x: 320, y: 390, rot: 180, open: false },
          { x: 193, y: 338, rot: 270, open: false },
        ].map((lid, index) => (
          <g key={`angle-lid-${index}`} transform={`rotate(${lid.rot} ${lid.x} ${lid.y})`}>
            {lid.open ? (
              <>
                <rect x={lid.x - 34} y={lid.y - 19} width="68" height="38" rx="14" fill="#082f2c" opacity="0.78" />
                <ellipse cx={lid.x + 4} cy={lid.y + 2} rx="10" ry="7" fill={TREAT} />
                <rect
                  x={lid.x - 38}
                  y={lid.y - 40}
                  width="76"
                  height="28"
                  rx="12"
                  fill={DECK}
                  stroke={CHARCOAL}
                  strokeWidth="3"
                  transform={`rotate(-18 ${lid.x} ${lid.y - 25})`}
                />
              </>
            ) : (
              <>
                <rect x={lid.x - 31} y={lid.y - 19} width="62" height="38" rx="15" fill={DECK} stroke={CHARCOAL} strokeWidth="3" />
                <rect x={lid.x - 11} y={lid.y - 3} width="22" height="7" rx="3.5" fill={CHARCOAL} />
                <rect x={lid.x - 24} y={lid.y - 14} width="48" height="4" rx="2" fill="#ffffff" opacity="0.5" />
              </>
            )}
          </g>
        ))}

        <ellipse cx="320" cy="335" rx="77" ry="34" fill={`url(#angle-deck-${uid})`} stroke={CHARCOAL} strokeWidth="4" />
        <ellipse cx="320" cy="335" rx="68" ry="27" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.55" />
        <g transform="translate(320 333) scale(1.1 0.62)">
          <PawEmblem x={0} y={0} scale={1.5} />
        </g>

        <g transform="translate(230 444)">
          <rect width="180" height="62" rx="24" fill="#d7cab1" stroke="#b7a78b" strokeWidth="3" />
          <rect x="14" y="13" width="152" height="36" rx="15" fill="#857865" opacity="0.55" />
          <rect x="27" y="21" width="67" height="20" rx="10" fill="#f8f2e7" />
          <rect x="42" y="25" width="35" height="12" rx="6" fill={TEAL} />
          <rect x="101" y="21" width="25" height="20" rx="10" fill={CHARCOAL} />
          <rect x="136" y="21" width="17" height="20" rx="8" fill={TEAL_DARK} />
        </g>

        <path d="M153 507 C195 532 250 542 320 542" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.12" />
        <rect x="151" y="526" width="64" height="18" rx="9" fill="#090c0e" />
        <rect x="425" y="526" width="64" height="18" rx="9" fill="#090c0e" />

        <g transform="translate(277 478)">
          <rect width="86" height="24" rx="12" fill="#111619" stroke="#59636a" strokeWidth="1.5" />
          <text
            x="43"
            y="16"
            textAnchor="middle"
            fontFamily="DM Sans, Manrope, sans-serif"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
            fill="#d9e2e4"
          >
            PAWQUEST
          </text>
        </g>
      </g>
    </svg>
  )
}

function BundleStation({ x, y, scale, uid, label }: { x: number; y: number; scale: number; uid: string; label: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="142" rx="168" ry="24" fill={INK} opacity="0.11" />
      <circle cx="0" cy="0" r="156" fill={`url(#bundle-shell-${uid})`} />
      <circle cx="0" cy="0" r="146" fill={`url(#bundle-deck-${uid})`} />
      <circle cx="0" cy="0" r="133" fill="none" stroke="#8f806a" strokeWidth="16" opacity="0.32" />
      <circle cx="0" cy="0" r="133" fill="none" stroke="#f8f2e7" strokeWidth="8" />
      <circle cx="0" cy="0" r="84" fill="none" stroke={`url(#bundle-ring-${uid})`} strokeWidth="30" />
      <circle cx="0" cy="0" r="50" fill={DECK} stroke={CHARCOAL} strokeWidth="4" />
      <PawEmblem x={0} y={-2} scale={1.15} />
      {[-135, -105, -75, -45].map((angle, index) => {
        const radians = ((angle - 90) * Math.PI) / 180
        const px = Math.cos(radians) * 112
        const py = Math.sin(radians) * 112
        return (
          <g key={`${label}-port-${index}`}>
            <ellipse cx={px} cy={py} rx="11" ry="9" fill={INK} transform={`rotate(${angle + 90} ${px} ${py})`} />
            <ellipse cx={px} cy={py} rx="6" ry="4.5" fill="#0b4f49" transform={`rotate(${angle + 90} ${px} ${py})`} />
          </g>
        )
      })}
      {[-25, 18, 62, 108, 154].map((angle, index) => {
        const radians = ((angle - 90) * Math.PI) / 180
        return (
          <ellipse
            key={`${label}-treat-${index}`}
            cx={Math.cos(radians) * 122}
            cy={Math.sin(radians) * 122}
            rx="7"
            ry="5.5"
            fill={TREAT}
          />
        )
      })}
      <rect x="-54" y="64" width="108" height="42" rx="17" fill="#d7cab1" stroke="#b7a78b" strokeWidth="3" />
      <rect x="-40" y="75" width="48" height="20" rx="9" fill={TEAL} />
      <rect x="16" y="75" width="22" height="20" rx="9" fill={CHARCOAL} />
      <text
        x="0"
        y="-118"
        textAnchor="middle"
        fontFamily="DM Sans, Manrope, sans-serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="3"
        fill={SLATE}
      >
        {label}
      </text>
    </g>
  )
}

export function DuoBundleView({ className, title = 'Two PawQuest stations bundled together' }: VisualProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 640 640" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`bundle-bg-${uid}`} cx="50%" cy="40%" r="72%">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#eee5d5" />
        </radialGradient>
        <linearGradient id={`bundle-shell-${uid}`} x1="20%" y1="8%" x2="80%" y2="92%">
          <stop offset="0%" stopColor="#3b4449" />
          <stop offset="50%" stopColor="#20262a" />
          <stop offset="100%" stopColor="#101416" />
        </linearGradient>
        <linearGradient id={`bundle-deck-${uid}`} x1="18%" y1="8%" x2="82%" y2="92%">
          <stop offset="0%" stopColor="#fffaf1" />
          <stop offset="58%" stopColor="#f2e9d8" />
          <stop offset="100%" stopColor="#ded1b9" />
        </linearGradient>
        <linearGradient id={`bundle-ring-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={TEAL_LIGHT} />
          <stop offset="52%" stopColor={TEAL} />
          <stop offset="100%" stopColor={TEAL_DARK} />
        </linearGradient>
        <filter id={`bundle-shadow-${uid}`} x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow dx="0" dy="22" stdDeviation="22" floodColor={INK} floodOpacity="0.24" />
        </filter>
      </defs>

      <rect width="640" height="640" rx="44" fill={`url(#bundle-bg-${uid})`} />
      <g filter={`url(#bundle-shadow-${uid})`}>
        <BundleStation x={218} y={316} scale={0.9} uid={uid} label="STATION 01" />
        <BundleStation x={438} y={356} scale={0.98} uid={uid} label="STATION 02" />

        <g transform="translate(464 516) rotate(-8)">
          <rect width="130" height="74" rx="20" fill={SAND} stroke="#cbbda2" strokeWidth="3" />
          <rect y="17" width="130" height="34" fill={TEAL} />
          <g transform="translate(65 34) scale(0.72)">
            <PawEmblem x={0} y={0} scale={1} fill={CREAM} />
          </g>
          <text
            x="65"
            y="65"
            textAnchor="middle"
            fontFamily="DM Sans, Manrope, sans-serif"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
            fill={CHARCOAL}
          >
            SNACK BLEND
          </text>
        </g>
      </g>
    </svg>
  )
}
