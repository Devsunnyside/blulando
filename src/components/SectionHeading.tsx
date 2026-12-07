import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
        dark ? 'bg-white/8 text-glow ring-1 ring-white/12' : 'bg-lilac text-violet'
      }`}
    >
      <span className={`size-1.5 rounded-full ${dark ? 'bg-glow' : 'bg-violet'}`} />
      {children}
    </span>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  dark = false,
  align = 'center',
}: {
  id: string
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  dark?: boolean
  align?: 'center' | 'left'
}) {
  return (
    <Reveal className={`flex flex-col gap-5 ${align === 'center' ? 'mx-auto items-center text-center' : 'items-start'} max-w-3xl`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={`font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.6rem] ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {lead && <p className={`max-w-2xl text-lg leading-relaxed text-pretty ${dark ? 'text-white/65' : 'text-slate'}`}>{lead}</p>}
    </Reveal>
  )
}
