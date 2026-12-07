import markImg from '../assets/b-bull-mark.png'
import shadowLogo from '../assets/b-bull-shadow.png'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return <img src={markImg} alt="" aria-hidden="true" width={162} height={164} className={`object-contain ${className}`} />
}

type WordmarkTone = 'ink' | 'white' | 'ghost'

export function Wordmark({ tone = 'ink', className = '' }: { tone?: WordmarkTone; className?: string }) {
  const color = tone === 'white' ? 'text-white' : tone === 'ghost' ? 'text-white/[0.07]' : 'text-ink'
  const shadow =
    tone === 'ink'
      ? 'drop-shadow(-0.14em 0.18em 0.02em rgb(10 18 48 / 0.4))'
      : 'drop-shadow(-0.14em 0.18em 0.04em rgb(76 201 255 / 0.55))'
  return (
    <span className={`inline-flex items-end font-display leading-none font-extrabold tracking-[-0.04em] ${color} ${className}`}>
      <span className="sr-only">bluarena</span>
      <img
        src={shadowLogo}
        alt=""
        aria-hidden="true"
        width={70}
        height={72}
        className={`h-[0.92em] w-auto max-w-none select-none ${tone === 'ghost' ? 'opacity-45' : ''}`}
        style={{ filter: shadow }}
      />
      <span aria-hidden="true">luarena</span>
    </span>
  )
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return <Wordmark tone={dark ? 'white' : 'ink'} className="text-[26px]" />
}
