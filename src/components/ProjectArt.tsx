import type { ReactNode } from 'react'
import type { Motif } from '../data/content'

const B = '#7aa2ff'
const V = '#a78bfa'
const C = '#22d3ee'
const dim = 'rgba(167,176,200,0.35)'

const ART: Record<Motif, ReactNode> = {
  globe: (
    <g fill="none" stroke={B} strokeWidth="1.2">
      <circle cx="120" cy="65" r="44" />
      <ellipse cx="120" cy="65" rx="18" ry="44" />
      <ellipse cx="120" cy="65" rx="44" ry="16" />
      <circle cx="140" cy="48" r="3" fill={C} stroke="none" />
    </g>
  ),
  web: (
    <g>
      <rect x="40" y="22" width="160" height="88" rx="8" fill="none" stroke={B} strokeWidth="1.2" />
      <line x1="40" y1="38" x2="200" y2="38" stroke={B} strokeWidth="1.2" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="52" y={48 + i * 20} width="70" height="8" rx="4" fill={dim} />
          <rect x="132" y={48 + i * 20} width="46" height="8" rx="4" fill={i === 1 ? C : V} opacity="0.8" />
        </g>
      ))}
      {[48, 58, 68].map((x) => (
        <circle key={x} cx={x - 4} cy="30" r="2.2" fill={V} />
      ))}
    </g>
  ),
  nlp: (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="34" y={30 + i * 22} width="60" height="9" rx="4.5" fill={dim} />
          <rect x="100" y={30 + i * 22} width={i === 1 ? 54 : 34} height="9" rx="4.5" fill={[V, C, B][i]} opacity="0.85" />
          <rect x="160" y={30 + i * 22} width="46" height="9" rx="4.5" fill={dim} />
        </g>
      ))}
      <path d="M34 100 H206" stroke={B} strokeWidth="1" strokeDasharray="3 5" className="dash-move" />
    </g>
  ),
  chip: (
    <g fill="none" stroke={B} strokeWidth="1.2">
      <rect x="82" y="32" width="76" height="66" rx="8" />
      <rect x="98" y="48" width="44" height="34" rx="4" stroke={C} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={92 + i * 18} y1="32" x2={92 + i * 18} y2="18" />
          <line x1={92 + i * 18} y1="98" x2={92 + i * 18} y2="112" />
          <line x1="82" y1={42 + i * 16} x2="68" y2={42 + i * 16} />
          <line x1="158" y1={42 + i * 16} x2="172" y2={42 + i * 16} />
        </g>
      ))}
      <circle cx="120" cy="65" r="3" fill={V} stroke="none" />
    </g>
  ),
  db: (
    <g fill="none" stroke={B} strokeWidth="1.2">
      {[[60, 40], [180, 40], [120, 88]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y - 12} rx="26" ry="8" stroke={C} />
          <path d={`M${x - 26} ${y - 12} v24 a26 8 0 0 0 52 0 v-24`} />
        </g>
      ))}
      <path d="M86 44 H154 M70 66 L110 82 M170 66 L130 82" stroke={V} className="dash-move" />
    </g>
  ),
  dash: (
    <g>
      {[22, 40, 30, 58, 46, 70].map((h, i) => (
        <rect key={i} x={40 + i * 20} y={104 - h} width="12" height={h} rx="3" fill={i % 2 ? V : B} opacity="0.8" />
      ))}
      <polyline points="46,70 66,56 86,64 106,36 126,48 146,28" fill="none" stroke={C} strokeWidth="2" />
      <circle cx="190" cy="52" r="22" fill="none" stroke={dim} strokeWidth="8" />
      <path d="M190 30 a22 22 0 0 1 20 30" fill="none" stroke={C} strokeWidth="8" />
    </g>
  ),
  image: (
    <g>
      {Array.from({ length: 24 }).map((_, i) => (
        <rect key={i} x={60 + (i % 6) * 20} y={24 + Math.floor(i / 6) * 20} width="16" height="16" rx="3" fill={i % 5 === 0 ? V : B} opacity={0.15 + ((i * 37) % 10) / 14} />
      ))}
      <rect x="86" y="42" width="68" height="48" rx="4" fill="none" stroke={C} strokeWidth="1.6" strokeDasharray="5 4" className="dash-move" />
    </g>
  ),
  hospital: (
    <g>
      <rect x="86" y="18" width="68" height="68" rx="16" fill="none" stroke={B} strokeWidth="1.2" />
      <path d="M120 34 v36 M102 52 h36" stroke={C} strokeWidth="8" strokeLinecap="round" />
      <polyline points="30,104 80,104 92,92 104,116 118,96 130,104 210,104" fill="none" stroke={V} strokeWidth="1.6" />
    </g>
  ),
  filters: (
    <g>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={52 + c * 22} y={34 + r * 22} width="18" height="18" rx="3" fill="none" stroke={r === 1 && c === 1 ? C : B} strokeWidth="1.2" />
        )),
      )}
      <path d="M126 65 H150" stroke={V} strokeWidth="2" markerEnd="url(#arrow)" />
      <path d="M150 65 l-6 -5 m6 5 l-6 5" stroke={V} strokeWidth="2" fill="none" />
      <rect x="160" y="43" width="44" height="44" rx="6" fill={V} opacity="0.35" />
    </g>
  ),
  sensor: (
    <g fill="none" strokeWidth="1.4">
      <rect x="30" y="46" width="34" height="38" rx="5" stroke={B} />
      <circle cx="42" cy="65" r="5" stroke={C} />
      <circle cx="54" cy="65" r="5" stroke={C} />
      {[18, 32, 46].map((r, i) => (
        <path key={r} d={`M${70 + r * 0.2} ${65 - r} a${r} ${r} 0 0 1 0 ${r * 2}`} stroke={C} opacity={1 - i * 0.25} />
      ))}
      <line x1="200" y1="24" x2="200" y2="106" stroke={V} />
      {[30, 50, 70, 90].map((y) => (
        <line key={y} x1="194" y1={y} x2="200" y2={y} stroke={V} />
      ))}
    </g>
  ),
  lock: (
    <g fill="none" stroke={B} strokeWidth="1.4">
      <rect x="92" y="52" width="56" height="46" rx="8" />
      <path d="M102 52 v-12 a18 18 0 0 1 36 0 v12" stroke={C} />
      <circle cx="120" cy="72" r="5" fill={V} stroke="none" />
      <path d="M120 76 v12" stroke={V} />
      {Array.from({ length: 6 }).map((_, i) => (
        <text key={i} x={28 + i * 8} y={20} fontSize="7" fill={dim} stroke="none" fontFamily="monospace">{i % 2 ? '1' : '0'}</text>
      ))}
    </g>
  ),
  turing: (
    <g>
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i}>
          <rect x={22 + i * 28} y="58" width="26" height="26" rx="3" fill="none" stroke={B} strokeWidth="1.2" />
          <text x={35 + i * 28} y="76" fontSize="12" textAnchor="middle" fill={i === 3 ? C : dim} fontFamily="monospace">{[0, 1, 1, 0, 1, 0, 0][i]}</text>
        </g>
      ))}
      <path d="M106 52 l8 -14 l8 14 z" fill={V} className="float-y" />
      <rect x="98" y="22" width="32" height="14" rx="4" fill="none" stroke={V} />
    </g>
  ),
  game: (
    <g>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={50 + (i % 4) * 36} y={30 + Math.floor(i / 4) * 40} width="30" height="34" rx="6" fill={i === 1 || i === 6 ? 'none' : 'rgba(122,162,255,0.12)'} stroke={i === 1 || i === 6 ? C : B} strokeWidth="1.2" />
      ))}
      <text x="116" y="53" fontSize="14" fill={C} textAnchor="middle" fontFamily="monospace">?</text>
      <text x="80" y="93" fontSize="14" fill={C} textAnchor="middle" fontFamily="monospace">?</text>
    </g>
  ),
  health: (
    <g>
      <polyline points="22,70 60,70 72,48 88,92 102,60 114,70 218,70" fill="none" stroke={C} strokeWidth="1.8" />
      {[34, 54, 40, 66].map((h, i) => (
        <rect key={i} x={50 + i * 36} y={112 - h * 0.5} width="14" height={h * 0.5} rx="3" fill={V} opacity="0.55" />
      ))}
    </g>
  ),
}

export function ProjectArt({ motif }: { motif: Motif }) {
  return (
    <svg viewBox="0 0 240 130" className="h-full w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`glow-${motif}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#3b6bff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3b6bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="240" height="130" fill={`url(#glow-${motif})`} />
      {ART[motif]}
    </svg>
  )
}
