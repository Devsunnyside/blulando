import type { ReactNode } from 'react'

export function PhoneFrame({ children, className = '', dark = false }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={`relative rounded-[2.6rem] bg-abyss p-[7px] shadow-[0_40px_80px_-30px_rgb(6_11_34/0.55),0_0_0_1px_rgb(255_255_255/0.06)_inset] ${className}`}
    >
      <div className={`relative h-full overflow-hidden rounded-[2.15rem] ${dark ? 'bg-ink text-white' : 'bg-mist text-ink'}`}>
        <div className="absolute top-2 left-1/2 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-abyss" />
        <div className={`flex items-center justify-between px-6 pt-2.5 pb-1 font-mono text-[10px] font-semibold ${dark ? 'text-white/80' : 'text-ink/70'}`}>
          <span>9:41</span>
          <span className="flex gap-1">
            <span className="h-2 w-3 rounded-[2px] bg-current opacity-70" />
            <span className="h-2 w-4 rounded-[2px] bg-current" />
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

export function BrowserFrame({ children, className = '', url = 'app.bluarena.com' }: { children: ReactNode; className?: string; url?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-30px_rgb(6_11_34/0.5)] ring-1 ring-ink/8 ${className}`}>
      <div className="flex items-center gap-3 border-b border-ink/6 bg-mist px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff6b6b]/80" />
          <span className="size-2.5 rounded-full bg-[#ffc24b]/80" />
          <span className="size-2.5 rounded-full bg-[#3ddc84]/80" />
        </div>
        <div className="mx-auto w-full max-w-xs truncate rounded-md bg-white px-3 py-1 text-center font-mono text-[10px] text-slate ring-1 ring-ink/6">
          {url}
        </div>
        <div className="w-10" />
      </div>
      {children}
    </div>
  )
}

export function Avatar({ name, hue = 220, size = 'size-8', src }: { name: string; hue?: number; size?: string; src?: string }) {
  if (src)
    return <img src={src} alt="" aria-hidden="true" className={`shrink-0 rounded-full object-cover ring-2 ring-white ${size}`} />
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display text-[11px] font-bold text-white ring-2 ring-white ${size}`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 90% 60%), hsl(${hue + 40} 80% 50%))` }}
      aria-hidden="true"
    >
      {name.slice(0, 1)}
    </span>
  )
}
