/* Collectible stamp-style achievement badges. Artwork lives in src/assets/stamps. */
import shankara from '../../assets/stamps/shankara.webp'
import thirupathi from '../../assets/stamps/thirupathi.webp'
import thotsakan from '../../assets/stamps/thotsakan.webp'

export type BadgeKind = 'thotsakan' | 'shankara' | 'thirupathi'

export const badgeMeta: Record<BadgeKind, { name: string; desc: string; src: string; tint: string; tilt: string }> = {
  thotsakan: { name: 'Thotsakan', desc: '30-day streak', src: thotsakan, tint: '52 211 153', tilt: '-rotate-3' },
  shankara: { name: 'Adi Shankara', desc: '100 check-ins', src: shankara, tint: '255 138 76', tilt: 'rotate-2' },
  thirupathi: { name: 'Thirupathi', desc: 'Challenge champion', src: thirupathi, tint: '255 107 138', tilt: '-rotate-2' },
}

export function BadgeArt({ kind, className = 'size-24', lift = false }: { kind: BadgeKind; className?: string; lift?: boolean }) {
  const m = badgeMeta[kind]
  return (
    <img
      src={m.src}
      alt={`${m.name} stamp badge`}
      loading="lazy"
      decoding="async"
      className={`object-contain ${
        lift ? 'drop-shadow-[0_18px_28px_rgb(6_11_34/0.6)]' : 'drop-shadow-[0_2px_4px_rgb(6_11_34/0.3)]'
      } ${className}`}
    />
  )
}

/* Bluarena cancellation mark, overlapping a stamp corner to tie the artwork to the brand. */
export function Postmark({ label, className = '' }: { label: string; className?: string }) {
  const id = `pm-${label.replace(/\W/g, '')}`
  return (
    <svg viewBox="0 0 160 90" className={className} aria-hidden="true">
      <defs>
        <path id={id} d="M45 45m-30 0a30 30 0 1 1 60 0a30 30 0 1 1-60 0" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="45" cy="45" r="38" />
        <circle cx="45" cy="45" r="22" strokeOpacity=".6" />
        {[30, 40, 50, 60].map((y) => (
          <path key={y} d={`M88 ${y}c9-6 18 6 27 0s18-6 27 0 9 4 14 2`} />
        ))}
      </g>
      <text fill="currentColor" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600" letterSpacing="1.5">
        <textPath href={`#${id}`}>BLUARENA · {label.toUpperCase()} ·</textPath>
      </text>
      <text x="45" y="49" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800">
        BA
      </text>
    </svg>
  )
}
