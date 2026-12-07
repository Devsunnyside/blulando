import type { ComponentType, ReactNode, SVGProps } from 'react'
import ringsImg from '../assets/kv2-rings.jpg'
import kioskImg from '../assets/kv2-kiosk.jpg'
import { BrowserFrame, PhoneFrame } from '../components/Frames'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import {
  Alert,
  ArrowRight,
  Bell,
  Calendar,
  Card,
  Chart,
  Chat,
  Check,
  Clock,
  Compass,
  Flame,
  Medal,
  Pulse,
  Qr,
  Share,
  Ticket,
  Trophy,
  UserCircle,
} from '../components/icons'
import { BadgeArt, badgeMeta, Postmark, type BadgeKind } from '../components/mockups/BadgeArt'
import { CommunityFeed } from '../components/mockups/CommunityFeed'
import { Coupon, Leaderboard } from '../components/mockups/MemberScreens'
import { OwnerAnalytics } from '../components/mockups/OwnerAnalytics'
import { useCountUp, useInView } from '../lib/useInView'
import { useModal } from '../lib/modal'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

function FeatureList({ items, dark = false }: { items: [Icon, string][]; dark?: boolean }) {
  return (
    <ul className="mt-8 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
      {items.map(([I, label]) => (
        <li key={label} className={`flex items-center gap-3 text-[15px] font-medium ${dark ? 'text-white/85' : 'text-ink'}`}>
          <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${dark ? 'bg-white/10 text-glow' : 'bg-lilac text-violet'}`}>
            <I width={18} height={18} />
          </span>
          {label}
        </li>
      ))}
    </ul>
  )
}

function Copy({
  step,
  title,
  children,
  features,
  cta,
  onCta,
  dark = false,
  headingId,
}: {
  step: string
  title: ReactNode
  children: ReactNode
  features: [Icon, string][]
  cta: string
  onCta: () => void
  dark?: boolean
  headingId: string
}) {
  return (
    <Reveal className="flex flex-col items-start">
      <span className={`font-mono text-[12px] font-semibold tracking-[0.14em] uppercase ${dark ? 'text-glow' : 'text-violet'}`}>{step}</span>
      <h3 id={headingId} className={`mt-4 font-display text-[2.2rem] leading-[1.02] font-bold tracking-[-0.03em] text-balance sm:text-5xl ${dark ? 'text-white' : ''}`}>
        {title}
      </h3>
      <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? 'text-white/65' : 'text-slate'}`}>{children}</p>
      <FeatureList items={features} dark={dark} />
      <button
        type="button"
        onClick={onCta}
        className={`group mt-9 inline-flex cursor-pointer items-center gap-2 text-[15px] font-semibold ${dark ? 'text-white' : 'text-electric'}`}
      >
        {cta}
        <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-1" />
      </button>
    </Reveal>
  )
}

function StreakJourney() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 })
  const streak = useCountUp(30, inView, 1800)
  const steps = [
    { icon: Qr, label: 'Scan', sub: 'Gym QR at the desk' },
    { icon: Flame, label: 'Streak +1', sub: 'Every visit counts' },
    { icon: Medal, label: 'Unlock', sub: 'Art-grade badges' },
    { icon: Ticket, label: 'Redeem', sub: 'Local brand rewards' },
  ]
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-4">
      {steps.map(({ icon: I, label, sub }, i) => (
        <div
          key={label}
          className={`relative rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          style={{ transitionDelay: `${i * 160}ms` }}
        >
          <div className="flex items-center justify-between">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-violet text-white">
              <I width={20} height={20} />
            </span>
            <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
          </div>
          <p className="mt-4 font-display text-lg font-bold text-white">{i === 1 ? `Day ${streak}` : label}</p>
          <p className="text-[13px] text-white/55">{sub}</p>
        </div>
      ))}
    </div>
  )
}

export function KeyValues() {
  const open = useModal()
  return (
    <section aria-labelledby="kv-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="kv-title"
          eyebrow="How it works"
          title={
            <>
              Everything That Makes Fitness <span className="text-gradient">More Meaningful.</span>
            </>
          }
          lead="Three experiences, one loop: show up at your gym, build momentum with your community, and get rewarded by the local businesses around you."
        />
      </div>

      {/* KV1 — Community */}
      <div id="members" className="mx-auto mt-24 grid max-w-7xl scroll-mt-24 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-lilac px-6 pt-10 sm:px-12">
            <div aria-hidden="true" className="absolute -top-20 -left-20 size-72 rounded-full bg-violet/25 blur-3xl" />
            <div className="relative flex items-end justify-center gap-5">
              <PhoneFrame className="w-[260px] translate-y-6">
                <div className="h-[520px]">
                  <CommunityFeed />
                </div>
              </PhoneFrame>
              <div className="mb-24 hidden w-48 flex-col gap-3 sm:flex">
                <div className="rounded-2xl bg-white p-3.5 shadow-lg ring-1 ring-ink/5">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-violet uppercase">
                    <Compass width={12} height={12} /> Discover
                  </p>
                  <p className="mt-1.5 text-[13px] font-semibold">Northside Strength Club</p>
                  <p className="text-[11px] text-slate">Open challenge · Sunday 5K</p>
                </div>
                <div className="rounded-2xl bg-ink p-3.5 text-white shadow-lg">
                  <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-glow uppercase">
                    <Calendar width={12} height={12} /> Event
                  </p>
                  <p className="mt-1.5 text-[13px] font-semibold">Saturday Team WOD</p>
                  <p className="text-[11px] text-white/60">18 going</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="order-1 lg:order-2">
          <Copy
            headingId="kv1"
            step="01 · Build your fitness community"
            title="Your Gym. Your People. Your Community."
            features={[
              [Chat, 'Community feed'],
              [UserCircle, 'Profiles & following'],
              [Pulse, 'Posts, comments & voting'],
              [Trophy, 'Challenges & events'],
              [Compass, 'Cross-community discovery'],
            ]}
            cta="Join your gym's community"
            onCta={() => open('join')}
          >
            Every participating gym gets its own digital community: a living space where members share wins, ask questions, rally around
            challenges and discover communities beyond their own four walls.
          </Copy>
        </div>
      </div>

      {/* KV2 — Signature: QR streaks */}
      <div id="rewards" className="mt-28 scroll-mt-20 px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-abyss px-5 pt-[440px] pb-20 ring-1 ring-white/8 sm:px-10 sm:pt-[520px] lg:rounded-[3rem] lg:py-28">
          {/* cinematic backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[620px] sm:h-[720px] lg:h-[1000px] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]">
            <img src={ringsImg} alt="" width={1200} height={930} loading="lazy" className="absolute inset-0 size-full object-cover object-top opacity-100 grayscale contrast-125 lg:left-[30%] lg:w-[70%]" />
            <div className="absolute inset-0 bg-electric/20 mix-blend-color" />
            <div className="absolute inset-0 bg-gradient-to-r from-abyss via-abyss/50 via-35% to-transparent to-60% max-lg:bg-gradient-to-b max-lg:from-transparent max-lg:via-transparent max-lg:via-50% max-lg:to-abyss" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_30%,transparent_35%,rgb(6_11_34/0.6)_70%,rgb(6_11_34/0.98)_100%)] lg:bg-[radial-gradient(ellipse_38%_55%_at_66%_34%,transparent_35%,rgb(6_11_34/0.6)_70%,rgb(6_11_34/0.98)_100%)]" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -bottom-40 size-[620px] rounded-full bg-violet/20 blur-[140px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-20 size-[520px] rounded-full bg-electric/15 blur-[140px]" />
          {/* editorial hairlines */}
          <div aria-hidden="true" className="pointer-events-none absolute top-[18%] left-6 hidden h-40 w-px bg-white/15 lg:block" />
          <div aria-hidden="true" className="pointer-events-none absolute top-[38%] right-6 hidden h-40 w-px bg-white/15 lg:block" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <Copy
              dark
              headingId="kv2"
              step="02 · Signature feature · Turn consistency into achievements"
              title={
                <>
                  Every Visit Counts. <span className="bg-gradient-to-r from-glow to-[#b8a6ff] bg-clip-text text-transparent">Every Streak Tells a Story.</span>
                </>
              }
              features={[
                [Qr, 'Gym-specific QR attendance'],
                [Flame, 'Daily streak tracking'],
                [Chart, 'Streak leaderboard'],
                [Medal, 'Heritage art badges'],
                [Share, 'Shareable achievements'],
                [Ticket, 'Local brand rewards'],
              ]}
              cta="Start your streak"
              onCta={() => open('join')}
            >
              A QR code at the front desk is the bridge between the gym floor and your digital community. Each scan extends your streak, climbs
              the leaderboard and moves you closer to collectible stamp-style badges inspired by legendary figures and landmarks.
            </Copy>

            <Reveal delay={120} className="relative">
              <div className="grid grid-cols-6 gap-4">
                <div className="relative col-span-6 overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10">
                  <img
                    src={kioskImg}
                    alt="A member holding her phone up to a Bluarena QR check-in kiosk at the gym"
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover saturate-[0.85]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-electric/25 via-transparent to-violet/20 mix-blend-multiply" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-transparent" />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-5">
                    {['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-16 left-0 border-b-2 border-l-2', 'bottom-16 right-0 border-b-2 border-r-2'].map((c) => (
                      <span key={c} className={`absolute size-6 rounded-md border-glow ${c}`} />
                    ))}
                    <span className="absolute inset-x-3 h-0.5 animate-scan rounded-full bg-glow shadow-[0_0_14px_2px_#4CC9FF]" />
                  </div>
                  <span aria-hidden="true" className="absolute top-4 left-4 rounded-md bg-abyss/60 px-2 py-1 font-mono text-[9px] tracking-[0.2em] text-glow uppercase ring-1 ring-white/10 backdrop-blur">
                    Scan · Ironworks
                  </span>
                  <div className="absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-2xl bg-abyss/75 p-3 text-white ring-1 ring-white/10 backdrop-blur-md">
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#3ddc84]/20 text-[#3ddc84]">
                      <Check width={16} height={16} strokeWidth={2.6} />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[13px] font-semibold">Checked in · Ironworks</p>
                      <p className="text-[11px] text-white/60">Streak extended</p>
                    </div>
                  </div>
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <Leaderboard dark />
                </div>
                <div className="col-span-6 rounded-2xl bg-white/[0.04] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_30px_60px_-30px_rgb(0_0_0/0.8)] ring-1 ring-white/10 backdrop-blur-xl sm:col-span-3">
                  <Coupon brand="Local nutrition partner" offer="Free shake" note="Unlocked at 30-day streak" from="#2F6BFF" to="#7B5CFF" />
                  <p className="mt-2 text-center font-mono text-[10px] text-white/40">Illustrative reward</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative mx-auto mt-16 max-w-7xl">
            <StreakJourney />
          </div>

          {/* badge collection */}
          <div className="relative mx-auto mt-16 max-w-7xl">
            <Reveal className="flex flex-col items-center gap-2 text-center">
              <p className="font-mono text-[12px] tracking-[0.14em] text-glow uppercase">The badge collection</p>
              <p className="max-w-xl text-white/60">Not stickers. Collectible emblems that honour discipline, courage and persistence.</p>
            </Reveal>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {(Object.keys(badgeMeta) as BadgeKind[]).map((k, i) => (
                <Reveal key={k} delay={i * 120}>
                  <div className="group relative flex flex-col items-center overflow-hidden rounded-[2rem] bg-white/5 px-6 pt-10 pb-8 text-center ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-6 left-1/2 size-64 -translate-x-1/2 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
                      style={{
                        background: `radial-gradient(circle, rgb(${badgeMeta[k].tint} / 0.35), rgb(123 92 255 / 0.25) 45%, transparent 70%)`,
                      }}
                    />
                    <div className={`relative transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.04] group-hover:rotate-0 ${badgeMeta[k].tilt}`}>
                      <BadgeArt kind={k} lift className="h-60 w-auto max-w-full" />
                      <Postmark label={badgeMeta[k].desc} className="absolute -top-4 -right-12 w-32 rotate-12 text-glow opacity-75" />
                    </div>
                    <p className="mt-5 font-display text-xl font-bold text-white">{badgeMeta[k].name}</p>
                    <p className="font-mono text-[12px] text-white/50">{badgeMeta[k].desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KV3 — Gym management */}
      <div id="gyms" className="mx-auto mt-28 grid max-w-7xl scroll-mt-24 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Copy
          headingId="kv3"
          step="03 · Smarter gym management"
          title="Empowering Gyms Beyond the Workout Floor."
          features={[
            [Qr, 'QR attendance logging'],
            [Card, 'Membership & payments'],
            [Bell, 'Expiry notifications'],
            [Alert, 'Inactive-member alerts'],
            [Pulse, 'Retention analytics'],
            [Clock, 'Peak-hour analytics'],
            [Chart, 'Engagement insights'],
          ]}
          cta="Bring Bluarena to your gym"
          onCta={() => open('partner', { role: 'Gym' })}
        >
          The owner dashboard turns every check-in into insight. Spot who's drifting before they cancel, know exactly when your floor is busiest,
          and see how community challenges translate into real visits.
        </Copy>
        <Reveal delay={120} className="relative">
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-electric/12 to-violet/12 blur-2xl" />
          <BrowserFrame url="owners.bluarena.com/ironworks">
            <OwnerAnalytics />
          </BrowserFrame>
        </Reveal>
      </div>
    </section>
  )
}
