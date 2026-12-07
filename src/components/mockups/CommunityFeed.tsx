import { Avatar } from '../Frames'
import { Chat, Flame, Heart, Trophy, Vote } from '../icons'
import { BadgeArt } from './BadgeArt'

export function CommunityFeed({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3 px-4 pt-3 pb-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[9px] tracking-widest text-slate uppercase">Community</p>
          <p className="font-display text-[17px] font-bold tracking-tight">Ironworks Collective</p>
        </div>
        <div className="flex -space-x-2">
          <Avatar name="Durga" hue={210} size="size-6" />
          <Avatar name="Gopala" hue={260} size="size-6" />
          <Avatar name="Meera" hue={190} size="size-6" />
        </div>
      </div>

      <div className="flex gap-1.5 text-[10px] font-semibold">
        {['Feed', 'Challenges', 'Events', 'Discover'].map((t, i) => (
          <span key={t} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-ink text-white' : 'bg-white text-slate ring-1 ring-ink/8'}`}>
            {t}
          </span>
        ))}
      </div>

      {/* achievement post */}
      <article className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/5">
        <div className="flex items-center gap-2">
          <Avatar name="Durga" hue={210} size="size-7" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="text-[11px] font-semibold">Durga R.</p>
            <p className="text-[9px] text-slate">unlocked a badge · 2m</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-3 rounded-xl bg-gradient-to-br from-electric/10 to-violet/10 p-2.5">
          <BadgeArt kind="thotsakan" className="h-12 w-10 shrink-0" />
          <div className="leading-tight">
            <p className="font-display text-[13px] font-bold">Thotsakan</p>
            <p className="text-[10px] text-slate">30 days. Zero excuses.</p>
          </div>
        </div>
        <div className="mt-2 flex gap-3 text-[10px] text-slate">
          <span className="flex items-center gap-1 text-electric">
            <Heart width={12} height={12} /> 48
          </span>
          <span className="flex items-center gap-1">
            <Chat width={12} height={12} /> 12
          </span>
        </div>
      </article>

      {/* challenge */}
      <article className="rounded-2xl bg-ink p-3 text-white">
        <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-glow uppercase">
          <Trophy width={12} height={12} /> New challenge
        </div>
        <p className="mt-1 font-display text-[14px] leading-tight font-bold">October Iron Month</p>
        <p className="text-[10px] text-white/60">20 visits in 30 days · 64 joined</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-electric to-glow" />
        </div>
      </article>

      {!compact && (
        <article className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-ink/5">
          <div className="flex items-center gap-2">
            <Avatar name="Gopala" hue={260} size="size-7" />
            <div className="flex-1 leading-tight">
              <p className="text-[11px] font-semibold">Gopala K.</p>
              <p className="text-[9px] text-slate">asked the community</p>
            </div>
          </div>
          <p className="mt-2 text-[11px] leading-snug">Best time for a quiet leg day here? Thinking early mornings.</p>
          <div className="mt-2 flex items-center gap-3 text-[10px] text-slate">
            <span className="flex items-center gap-1 font-semibold text-violet">
              <Vote width={12} height={12} /> 23
            </span>
            <span className="flex items-center gap-1">
              <Chat width={12} height={12} /> 9 replies
            </span>
            <span className="ml-auto flex items-center gap-1">
              <Flame width={12} height={12} className="text-[#FF8A4C]" /> 14-day
            </span>
          </div>
        </article>
      )}
    </div>
  )
}
