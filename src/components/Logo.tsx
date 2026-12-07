import markImg from '../assets/b-bull-mark.png'

export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return <img src={markImg} alt="" aria-hidden="true" width={162} height={164} className={`object-contain ${className}`} />
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark className="h-9 w-auto" />
      <span className={`font-display text-[26px] leading-none font-extrabold tracking-[-0.04em] ${dark ? 'text-white' : 'text-ink'}`}>bluarena</span>
    </span>
  )
}
