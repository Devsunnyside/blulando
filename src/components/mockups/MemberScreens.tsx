import { useEffect, useState } from 'react'
import { Avatar } from '../Frames'
import { Alert, Check, Clock, Flame, Qr, Ticket, Trophy } from '../icons'
import { BadgeArt } from './BadgeArt'

const week = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export function StreakWeek({ filled = 5, dark = false }: { filled?: number; dark?: boolean }) {
  return (
    <div className="flex justify-between gap-1">
      {week.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <span
            className={`flex size-6 items-center justify-center rounded-full text-[9px] ${
              i < filled
                ? 'bg-gradient-to-br from-electric to-violet text-white'
                : dark
                  ? 'bg-white/8 text-white/40'
                  : 'bg-ink/5 text-slate'
            }`}
          >
            {i < filled ? <Check width={11} height={11} strokeWidth={3} /> : ''}
          </span>
          <span className={`font-mono text-[8px] ${dark ? 'text-white/50' : 'text-slate'}`}>{d}</span>
        </div>
      ))}
    </div>
  )
}

export function MemberDashboard() {
  return (
    <div className="flex flex-col gap-3 px-4 pt-3 pb-6">
      <div className="flex items-center gap-2.5">
        <Avatar name="Ranabhatta" hue={225} size="size-9" />
        <div className="leading-tight">
          <p className="text-[10px] text-slate">Good morning,</p>
          <p className="font-display text-[16px] font-bold tracking-tight">Ranabhatta</p>
        </div>
      </div>
      <div className="rounded-2xl bg-ink p-3.5 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">Current streak</p>
            <p className="font-display text-[34px] leading-none font-extrabold">
              21<span className="ml-1 text-[13px] font-semibold text-white/60">days</span>
            </p>
          </div>
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#FF8A4C]/15 text-[#FF8A4C]">
            <Flame width={20} height={20} />
          </span>
        </div>
        <div className="mt-3">
          <StreakWeek filled={5} dark />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/5">
          <p className="font-mono text-[9px] text-slate uppercase">Rank</p>
          <p className="font-display text-[18px] font-bold">#4</p>
          <p className="text-[9px] text-slate">in your gym</p>
        </div>
        <div className="rounded-2xl bg-white p-3 ring-1 ring-ink/5">
          <p className="font-mono text-[9px] text-slate uppercase">Badges</p>
          <div className="mt-1 flex -space-x-2">
            <BadgeArt kind="thotsakan" className="h-8 w-7 -rotate-6" />
            <BadgeArt kind="shankara" className="h-8 w-7 rotate-3" />
            <BadgeArt kind="thirupathi" className="h-8 w-7 -rotate-2" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-electric to-violet p-3 text-white">
        <Qr width={22} height={22} />
        <div className="flex-1 leading-tight">
          <p className="text-[12px] font-semibold">Check in at Ironworks</p>
          <p className="text-[9px] text-white/70">Scan the QR at the front desk</p>
        </div>
      </div>
      <InfoSlider light />
    </div>
  )
}

export function QrScanScreen() {
  return (
    <div className="flex h-full flex-col items-center gap-3 px-5 pt-4 pb-5">
      <p className="font-mono text-[9px] tracking-widest text-white/50 uppercase">Ironworks Collective</p>
      <p className="font-display text-[17px] font-bold">Scan to check in</p>
      <div className="relative aspect-square w-full max-w-[150px] rounded-3xl bg-white/5 p-4 ring-1 ring-white/10">
        {/* corner brackets */}
        {['top-2 left-2 border-t-2 border-l-2', 'top-2 right-2 border-t-2 border-r-2', 'bottom-2 left-2 border-b-2 border-l-2', 'bottom-2 right-2 border-b-2 border-r-2'].map(
          (c) => (
            <span key={c} className={`absolute size-6 rounded-md border-glow ${c}`} />
          ),
        )}
        <QrGlyph />
        <span className="absolute inset-x-4 h-0.5 animate-scan rounded-full bg-glow shadow-[0_0_14px_2px_#4CC9FF]" />
      </div>
      <div className="flex w-full items-center gap-2.5 rounded-2xl bg-white/6 p-3 ring-1 ring-white/10">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#3ddc84]/15 text-[#3ddc84]">
          <Check width={16} height={16} strokeWidth={2.6} />
        </span>
        <div className="flex-1 leading-tight">
          <p className="text-[12px] font-semibold">Checked in · 06:42</p>
          <p className="text-[10px] text-white/55">Streak extended to 22 days</p>
        </div>
        <Flame width={18} height={18} className="text-[#FF8A4C]" />
      </div>
      <InfoSlider />
    </div>
  )
}

function InfoSlider({ light = false }: { light?: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % 3), 3800)
    return () => clearInterval(t)
  }, [])
  const card = 'flex h-[104px] shrink-0 flex-col justify-between rounded-2xl p-3 ring-1'
  const plain = light ? 'bg-white ring-ink/6' : 'bg-white/6 ring-white/10'
  const sub = light ? 'text-slate' : 'text-white/55'
  return (
    <div className="w-full">
      <div className="h-[104px] overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-0 transition-transform duration-700 ease-out" style={{ transform: `translateY(-${i * 104}px)` }}>
          <article className={`${card} ${light ? 'bg-gradient-to-br from-electric to-violet text-white ring-transparent' : 'bg-gradient-to-br from-electric/25 to-violet/25 ring-white/12'}`}>
            <div className="flex items-center justify-between">
              <span className={`font-mono text-[8px] tracking-widest ${light ? 'text-white/80' : 'text-glow'} uppercase`}>Article · Health</span>
              <span className="flex items-center gap-1 font-mono text-[8px] text-white/60">
                <Clock width={10} height={10} /> 5 min read
              </span>
            </div>
            <p className="font-display text-[13px] leading-tight font-bold">What creatine actually does to your body</p>
            <p className="line-clamp-2 text-[9px] leading-snug text-white/60">
              Muscle energy, water retention and recovery explained, plus why hydration matters.
            </p>
          </article>
          <div className={`${card} ${plain}`}>
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#FFB547]/15 text-[#FFB547]">
                <Alert width={16} height={16} />
              </span>
              <div className="flex-1 leading-tight">
                <p className="text-[12px] font-semibold">Evening session closed</p>
                <p className={`text-[10px] ${sub}`}>Ironworks · today 6–9 PM</p>
              </div>
            </div>
            <p className={`font-mono text-[8px] tracking-widest ${light ? 'text-slate/70' : 'text-white/40'} uppercase`}>Gym alert · plan a morning visit</p>
          </div>
          <div className={`${card} ${plain}`}>
            <div className="flex items-center gap-2.5">
              <span className={`flex size-8 items-center justify-center rounded-full ${light ? 'bg-violet/10 text-violet' : 'bg-violet/20 text-lilac'}`}>
                <Trophy width={16} height={16} />
              </span>
              <div className="flex-1 leading-tight">
                <p className="text-[12px] font-semibold">7-day streak challenge</p>
                <p className={`text-[10px] ${sub}`}>32 members joined</p>
              </div>
            </div>
            <button type="button" className="self-end rounded-full bg-gradient-to-r from-electric to-violet px-3 py-1 text-[10px] font-semibold text-white">
              Engage
            </button>
          </div>
        </div>
      </div>
      <div className="mt-2 flex justify-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((d) => (
          <span key={d} className={`h-1 rounded-full transition-all ${d === i ? 'w-4 bg-electric' : light ? 'w-1 bg-ink/15' : 'w-1 bg-white/25'}`} />
        ))}
      </div>
    </div>
  )
}

export function QrGlyph({ className = 'size-full' }: { className?: string }) {
  // Deterministic pseudo-QR pattern
  const cells: [number, number][] = []
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
      if (inFinder) continue
      if ((x * 7 + y * 13 + x * y) % 5 < 2) cells.push([x, y])
    }
  const finder = (ox: number, oy: number) => (
    <g key={`${ox}-${oy}`}>
      <rect x={ox} y={oy} width="7" height="7" rx="1.6" fill="none" stroke="white" strokeWidth="1" />
      <rect x={ox + 2} y={oy + 2} width="3" height="3" rx=".8" fill="white" />
    </g>
  )
  return (
    <svg viewBox="-0.5 -0.5 22 22" className={className} aria-hidden="true">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.1} y={y + 0.1} width=".8" height=".8" rx=".2" fill="white" fillOpacity=".9" />
      ))}
      {finder(0, 0)}
      {finder(14, 0)}
      {finder(0, 14)}
    </svg>
  )
}

export function BadgeUnlockScreen() {
  return (
    <div className="relative flex h-full flex-col items-center px-5 pt-6 pb-8 text-center">
      <div className="absolute top-16 left-1/2 size-48 -translate-x-1/2 rounded-full bg-violet/40 blur-3xl" />
      <p className="relative font-mono text-[9px] tracking-widest text-glow uppercase">Achievement unlocked</p>
      <div className="relative mt-5">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-violet/40" />
        <BadgeArt kind="shankara" className="relative h-40 w-32" />
      </div>
      <p className="relative mt-5 font-display text-[22px] font-extrabold">Adi Shankara</p>
      <p className="relative mt-1 text-[11px] leading-snug text-white/60">100 check-ins. Discipline is a daily practice.</p>
      <div className="relative mt-5 flex w-full gap-2">
        <span className="flex-1 rounded-full bg-white py-2 text-[11px] font-semibold text-ink">Share</span>
        <span className="flex-1 rounded-full bg-white/10 py-2 text-[11px] font-semibold ring-1 ring-white/15">Collection</span>
      </div>
    </div>
  )
}

export function RewardsScreen() {
  return (
    <div className="flex flex-col gap-3 px-4 pt-3 pb-6">
      <div>
        <p className="font-mono text-[9px] tracking-widest text-slate uppercase">Rewards</p>
        <p className="font-display text-[17px] font-bold tracking-tight">Earned by showing up</p>
      </div>
      <Coupon brand="Local apparel brand" offer="20% off" note="Unlocked at 21-day streak" from="#2F6BFF" to="#7B5CFF" />
      <Coupon brand="Neighbourhood nutrition" offer="Free shake" note="Unlocked: Thotsakan" from="#0A1230" to="#2F6BFF" />
      <div className="rounded-2xl border border-dashed border-ink/15 p-3 text-center">
        <p className="text-[10px] text-slate">Next reward at 30-day streak</p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/6">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-electric to-violet" />
        </div>
      </div>
    </div>
  )
}

export function Coupon({ brand, offer, note, from, to }: { brand: string; offer: string; note: string; from: string; to: string }) {
  return (
    <div className="relative flex overflow-hidden rounded-2xl text-white" style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}>
      <div className="flex-1 p-3">
        <p className="text-[9px] tracking-wide text-white/65 uppercase">{brand}</p>
        <p className="font-display text-[20px] leading-tight font-extrabold">{offer}</p>
        <p className="text-[9px] text-white/70">{note}</p>
      </div>
      <div className="relative flex w-14 items-center justify-center border-l border-dashed border-white/30">
        <Ticket width={20} height={20} />
        <span className="absolute -top-2 -left-2 size-4 rounded-full bg-mist" />
        <span className="absolute -bottom-2 -left-2 size-4 rounded-full bg-mist" />
      </div>
    </div>
  )
}

const board = [
  { name: 'Meera', days: 48, hue: 190 },
  { name: 'Arjun', days: 37, hue: 260 },
  { name: 'Durga', days: 30, hue: 210 },
  { name: 'Ranabhatta', days: 21, hue: 225, you: true },
]

export function Leaderboard({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`rounded-2xl p-4 ${dark ? 'bg-white/5 ring-1 ring-white/10' : 'bg-white shadow-sm ring-1 ring-ink/6'}`}>
      <div className="mb-3 flex items-center justify-between">
        <p className={`font-display text-sm font-bold ${dark ? 'text-white' : ''}`}>Streak leaderboard</p>
        <span className={`font-mono text-[10px] ${dark ? 'text-white/50' : 'text-slate'}`}>This month</span>
      </div>
      <ol className="flex flex-col gap-2">
        {board.map((b, i) => (
          <li
            key={b.name}
            className={`flex items-center gap-2.5 rounded-xl px-2 py-1.5 ${b.you ? (dark ? 'bg-electric/20' : 'bg-electric/8') : ''}`}
          >
            <span className={`w-4 font-mono text-[11px] font-semibold ${dark ? 'text-white/50' : 'text-slate'}`}>{i + 1}</span>
            <Avatar name={b.name} hue={b.hue} size="size-7" />
            <span className={`flex-1 text-[13px] font-medium ${dark ? 'text-white' : ''}`}>
              {b.name}
              {b.you && <span className="ml-1.5 text-[10px] text-electric">you</span>}
            </span>
            <span className={`flex items-center gap-1 font-mono text-[12px] font-semibold ${dark ? 'text-white' : ''}`}>
              <Flame width={13} height={13} className="text-[#FF8A4C]" />
              {b.days}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ChallengeScreen() {
  const entries = [
    { name: 'Arjun', kg: 165, hue: 260 },
    { name: 'Gopala', kg: 160, hue: 210 },
    { name: 'Ranabhatta', kg: 150, hue: 225, you: true },
  ]
  return (
    <div className="flex h-full flex-col gap-3 px-4 pt-3 pb-5">
      <div>
        <p className="font-mono text-[9px] tracking-widest text-glow uppercase">Ironworks · Gym challenge</p>
        <p className="font-display text-[17px] font-bold tracking-tight">Bench Press 170</p>
      </div>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-electric to-violet p-4 text-white">
        <div aria-hidden="true" className="absolute -top-8 -right-8 size-28 rounded-full bg-white/10" />
        <p className="font-mono text-[9px] tracking-widest text-white/70 uppercase">Target lift</p>
        <p className="font-display text-[40px] leading-none font-extrabold">
          170<span className="ml-1 text-[15px] font-semibold text-white/70">kg</span>
        </p>
        <p className="mt-1 text-[10px] text-white/75">One clean rep · verified by gym staff</p>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white/15 px-3 py-2 backdrop-blur">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold">
            <Trophy width={14} height={14} /> Prize
          </span>
          <span className="font-display text-[18px] font-extrabold">₹5,000</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-white/6 p-2.5 ring-1 ring-white/10">
          <p className="font-mono text-[8px] tracking-widest text-white/50 uppercase">Ends in</p>
          <p className="font-display text-[15px] font-bold">12 days</p>
        </div>
        <div className="rounded-2xl bg-white/6 p-2.5 ring-1 ring-white/10">
          <p className="font-mono text-[8px] tracking-widest text-white/50 uppercase">Your best</p>
          <p className="font-display text-[15px] font-bold">150 kg</p>
        </div>
      </div>
      <div className="rounded-2xl bg-white/6 p-3 ring-1 ring-white/10">
        <p className="mb-2 font-mono text-[8px] tracking-widest text-white/50 uppercase">Closest attempts</p>
        <div className="flex flex-col gap-2">
          {entries.map((e) => (
            <div key={e.name} className="flex items-center gap-2">
              <Avatar name={e.name} hue={e.hue} size="size-6" />
              <span className={`flex-1 text-[11px] ${e.you ? 'font-semibold text-glow' : ''}`}>{e.you ? 'You' : e.name}</span>
              <div className="h-1 w-16 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-electric to-glow" style={{ width: `${(e.kg / 170) * 100}%` }} />
              </div>
              <span className="w-12 text-right font-mono text-[10px] text-white/70">{e.kg} kg</span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="mt-auto rounded-full bg-white py-2.5 text-[12px] font-semibold text-ink">
        Join challenge
      </button>
    </div>
  )
}
