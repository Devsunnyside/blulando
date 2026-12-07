import markImg from '../assets/b-bull-mark.png'
import shadowLogo from '../assets/b-bull-shadow.png'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return <img src={markImg} alt="" aria-hidden="true" width={162} height={164} className={`object-contain ${className}`} />
}

type WordmarkTone = 'ink' | 'white' | 'ghost'

export function Wordmark({ tone = 'ink', className = '' }: { tone?: WordmarkTone; className?: string }) {
  const color = tone === 'white' ? 'text-white' : tone === 'ghost' ? 'text-white/[0.07]' : 'text-ink'
  const shadow =
    tone === 'ghost'
      ? 'opacity(0.45) drop-shadow(-0.06em 0.1em 0.05em rgb(76 201 255 / 0.4))'
      : tone === 'white'
        ? 'drop-shadow(-0.06em 0.1em 0.06em rgb(76 201 255 / 0.45))'
        : 'drop-shadow(-0.06em 0.1em 0.05em rgb(10 18 48 / 0.4))'
  return (
    <span className={`inline-flex items-baseline font-display leading-none font-extrabold tracking-[-0.04em] ${color} ${className}`}>
      <span className="relative inline-block">
        <img
          src={shadowLogo}
          alt=""
          aria-hidden="true"
          width={70}
          height={72}
          className="pointer-events-none absolute bottom-0 left-0 h-[0.58em] w-auto max-w-none -translate-x-[0.1em] translate-y-[0.08em] select-none"
          style={{ filter: shadow }}
        />
        <span className="relative">b</span>
      </span>
      luarena
    </span>
  )
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return <Wordmark tone={dark ? 'white' : 'ink'} className="text-[26px]" />
}
