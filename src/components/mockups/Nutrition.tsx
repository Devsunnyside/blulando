import bowlImg from '../../assets/salmon-bowl.jpg'
import { Camera, Droplet, Flame, Pencil } from '../icons'

export function FoodScanScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="relative mx-3 mt-2 aspect-square overflow-hidden rounded-3xl bg-[#0b0b0d]">
        <img src={bowlImg} alt="Salmon, avocado, egg and olive salad bowl being scanned" width={440} height={347} className="size-full scale-110 object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgb(6_11_34/0.55))]" />
        <span className="absolute top-[14%] left-[38%] rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink shadow">
          Salmon · 210
        </span>
        <span className="absolute top-[46%] right-[5%] rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink shadow">
          Avocado · 160
        </span>
        <span className="absolute bottom-[14%] left-[44%] rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink shadow">
          Egg · 78
        </span>
        <span className="absolute top-[52%] left-[5%] rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-semibold text-ink shadow">
          Olives · 60
        </span>
        <span className="absolute inset-x-6 h-0.5 animate-scan rounded-full bg-glow shadow-[0_0_14px_2px_#4CC9FF]" />
        {['top-3 left-3 border-t-2 border-l-2', 'top-3 right-3 border-t-2 border-r-2', 'bottom-3 left-3 border-b-2 border-l-2', 'bottom-3 right-3 border-b-2 border-r-2'].map(
          (c) => (
            <span key={c} className={`absolute size-5 rounded-md border-white ${c}`} />
          ),
        )}
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-white p-3 ring-1 ring-ink/6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-xl bg-electric/10 text-electric">
            <Camera width={16} height={16} />
          </span>
          <div className="flex-1 leading-tight">
            <p className="text-[11px] font-semibold">Chicken grain bowl</p>
            <p className="text-[9px] text-slate">AI estimate · tap to adjust</p>
          </div>
          <p className="font-display text-[22px] leading-none font-bold">430</p>
        </div>
        <div className="mt-2.5 flex gap-1.5 font-mono text-[9px]">
          {[['P 38g', 'bg-electric/10 text-electric'], ['C 41g', 'bg-violet/10 text-violet'], ['F 12g', 'bg-glow/20 text-ink']].map(([t, c]) => (
            <span key={t} className={`flex-1 rounded-full py-1 text-center font-semibold ${c}`}>{t}</span>
          ))}
        </div>
      </div>
      <div className="mx-3 mt-auto mb-3 grid grid-cols-3 gap-1.5 rounded-2xl bg-white p-1.5 ring-1 ring-ink/6">
        {[
          { label: 'Voice', active: false, icon: (
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          ) },
          { label: 'Camera', active: true, icon: <Camera width={16} height={16} /> },
          { label: 'Manual', active: false, icon: <Pencil width={16} height={16} /> },
        ].map((o) => (
          <span
            key={o.label}
            className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[9px] font-semibold ${o.active ? 'bg-gradient-to-br from-electric to-violet text-white shadow-md' : 'text-slate'}`}
          >
            {o.icon}
            {o.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export function MacrosScreen() {
  const days = [['M', 11], ['T', 12], ['W', 13], ['T', 14], ['F', 15], ['S', 16], ['S', 17]] as const
  const r = 30
  const c = 2 * Math.PI * r
  return (
    <div className="flex flex-col gap-3 px-3.5 pt-3 pb-5">
      <div className="flex items-center justify-between">
        <p className="font-display text-[17px] font-bold tracking-tight">Nutrition</p>
        <p className="font-mono text-[9px] tracking-widest text-slate uppercase">Today</p>
      </div>
      <div className="flex justify-between">
        {days.map(([d, n], i) => (
          <div key={i} className={`flex w-7 flex-col items-center rounded-lg py-1 ${i === 3 ? 'bg-electric text-white' : 'text-slate'}`}>
            <span className="text-[8px]">{d}</span>
            <span className="font-mono text-[9px] font-semibold">{n}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/6">
        <div>
          <p className="font-display text-[30px] leading-none font-extrabold tracking-tight">741</p>
          <p className="mt-1 text-[10px] text-slate">Calories left</p>
        </div>
        <div className="relative">
          <svg viewBox="0 0 72 72" className="size-16" aria-hidden="true">
            <circle cx="36" cy="36" r={r} fill="none" stroke="#0A1230" strokeOpacity=".07" strokeWidth="7" />
            <circle cx="36" cy="36" r={r} fill="none" stroke="#2F6BFF" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${c * 0.68} ${c}`} transform="rotate(-90 36 36)" />
          </svg>
          <Flame width={16} height={16} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-electric" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[['Protein', 55, 'bg-electric'], ['Carbs', 65, 'bg-violet'], ['Fat', 40, 'bg-glow']].map(([k, p, col]) => (
          <div key={k as string}>
            <p className="font-display text-[14px] font-bold">134g</p>
            <p className="text-[9px] text-slate">{k} left</p>
            <div className="mt-1 h-1 overflow-hidden rounded-full bg-ink/8">
              <div className={`h-full rounded-full ${col}`} style={{ width: `${p}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] font-semibold">Recently logged</p>
      {[
        ['Chicken grain bowl', 430, 'from-[#f4d6a8] to-[#c58a4e]', '38', '41', '12'],
        ['Salmon & greens', 515, 'from-[#9be7c4] to-[#2f9e7a]', '42', '30', '22'],
        ['Oats & berries', 320, 'from-[#c9b8ff] to-[#7b5cff]', '14', '52', '8'],
      ].map(([n, k, g, p, cb, f]) => (
        <div key={n as string} className="flex items-center gap-2.5 rounded-xl bg-white p-2 ring-1 ring-ink/6">
          <span className={`size-9 shrink-0 rounded-lg bg-gradient-to-br ${g}`} />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[10px] font-semibold">{n}</p>
            <p className="font-mono text-[8px] text-slate">{k} kcal · P{p} C{cb} F{f}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function HydrationScreen() {
  const r = 40
  const c = 2 * Math.PI * r
  return (
    <div className="flex h-full flex-col items-center gap-4 px-4 pt-4 pb-5">
      <p className="font-display text-[15px] font-bold tracking-tight">Current Hydration</p>
      <div className="relative">
        <svg viewBox="0 0 100 100" className="size-36" aria-hidden="true">
          <defs>
            <linearGradient id="hyd" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7B5CFF" />
              <stop offset="1" stopColor="#2F6BFF" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r={r} fill="none" stroke="#fff" strokeOpacity=".08" strokeWidth="8" />
          <circle cx="50" cy="50" r={r} fill="none" stroke="url(#hyd)" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${c * 0.84} ${c}`} transform="rotate(-90 50 50)" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="font-display text-[28px] leading-none font-extrabold">84%</p>
          <p className="mt-1 text-[10px] text-white/80">1,290 ml</p>
          <p className="font-mono text-[8px] text-white/45">-603 ml</p>
        </div>
      </div>
      <div className="grid w-full grid-cols-2 gap-2">
        {[['250 ml', 'bg-electric/20 text-glow'], ['500 ml', 'bg-white/8 text-white/80'], ['180 ml', 'bg-violet/20 text-lilac'], ['250 ml', 'bg-glow/15 text-glow']].map(([t, c2], i) => (
          <span key={i} className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2.5 text-[10px] font-semibold ring-1 ring-white/8 ${c2}`}>
            <Droplet width={12} height={12} /> {t}
          </span>
        ))}
      </div>
      <div className="mt-auto flex w-full items-center justify-around rounded-full bg-white/6 p-1.5 ring-1 ring-white/10">
        <Droplet width={14} height={14} className="text-white/50" />
        <span className="flex h-8 w-14 items-center justify-center rounded-full bg-gradient-to-r from-electric to-violet text-white">
          <Droplet width={14} height={14} />
        </span>
        <Flame width={14} height={14} className="text-white/50" />
      </div>
    </div>
  )
}
