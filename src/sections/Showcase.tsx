import { useState } from 'react'
import { BrowserFrame } from '../components/Frames'
import { Reveal } from '../components/Reveal'
import { Dumbbell, Flame, UserCircle, Users } from '../components/icons'
import { Wordmark } from '../components/Logo'
import { Eyebrow } from '../components/SectionHeading'
import { BadgeUnlockScreen, ChallengeScreen, MemberDashboard, QrScanScreen, RewardsScreen } from '../components/mockups/MemberScreens'
import { CommunityFeed } from '../components/mockups/CommunityFeed'
import { OwnerAnalytics } from '../components/mockups/OwnerAnalytics'

const tabs = [
  { id: 'member', label: 'Member', title: 'Your streak, rank and badges at a glance.', screen: <MemberDashboard />, dark: false },
  { id: 'checkin', label: 'Check-in', title: 'Scan the gym QR. Your visit counts instantly.', screen: <QrScanScreen />, dark: true },
  { id: 'challenge', label: 'Challenge', title: 'Bench 170 kg at your gym and win ₹5,000.', screen: <ChallengeScreen />, dark: true },
  { id: 'badges', label: 'Badges', title: 'Collectible art for every milestone.', screen: <BadgeUnlockScreen />, dark: true },
  { id: 'community', label: 'Community', title: 'Every gym gets its own living feed.', screen: <CommunityFeed />, dark: false },
  { id: 'owner', label: 'Gym Owner', title: 'Attendance, renewals and engagement in one view.', screen: null, dark: false },
  { id: 'rewards', label: 'Rewards', title: 'Consistency unlocks offers from local brands.', screen: <RewardsScreen />, dark: false },
] as const

type IconProps = { width?: number; height?: number }
const HomeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5z" />
  </svg>
)
const FuelIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...p}>
    <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1.5-3 4-3 7v3h3" />
  </svg>
)
const bottomNav = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'community', label: 'Community', Icon: Users },
  { id: 'gym', label: 'Gym', Icon: Dumbbell },
  { id: 'fuel', label: 'Fuel', Icon: FuelIcon },
  { id: 'streak', label: 'Streak', Icon: Flame },
  { id: 'profile', label: 'Profile', Icon: UserCircle },
]
const navFor: Record<string, string> = { member: 'home', checkin: 'gym', challenge: 'gym', badges: 'streak', community: 'community', rewards: 'profile' }

export function Showcase() {
  const [active, setActive] = useState<(typeof tabs)[number]['id']>('member')
  const tab = tabs.find((t) => t.id === active)!

  return (
    <section id="showcase" aria-labelledby="showcase-title" className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.5rem] bg-ink px-5 pt-16 pb-0 text-white shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] sm:px-10 sm:pt-20 lg:rounded-[3rem]">
        <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-electric/25 blur-[140px]" />

        <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <Eyebrow dark>Inside Bluarena</Eyebrow>
          <h2 id="showcase-title" className="font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.6rem]">
            One app for the gym floor and everything around it.
          </h2>
          <p className="text-lg text-white/60">Tap through the ecosystem. Every screen connects back to a real visit at a real gym.</p>
        </Reveal>

        <div role="tablist" aria-label="Product previews" className="relative mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls="showcase-panel"
              onClick={() => setActive(t.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                active === t.id ? 'bg-white text-ink shadow-lg' : 'bg-white/6 text-white/70 ring-1 ring-white/10 hover:bg-white/12 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="relative mt-5 text-center text-sm text-glow">
          {tab.title}
        </p>

        <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="relative mx-auto mt-10 max-w-5xl">
          <BrowserFrame
            className={`mx-auto w-full transition-all duration-500 lg:w-[86%] max-lg:hidden ${active === 'owner' ? '' : 'lg:hidden'}`}
            url="owners.bluarena.com/ironworks"
          >
            <OwnerAnalytics />
          </BrowserFrame>

          {/* featured tablet */}
          {active === 'owner' ? (
            <BrowserFrame className="w-full lg:hidden" url="owners.bluarena.com">
              <OwnerAnalytics dense />
            </BrowserFrame>
          ) : (
            <div className="mx-auto w-full max-w-5xl rounded-[2.2rem] bg-abyss p-3 shadow-[0_50px_100px_-30px_rgb(0_0_0/0.7),0_0_0_1px_rgb(255_255_255/0.08)_inset]">
              <div className="relative flex h-[600px] flex-col overflow-hidden rounded-[1.6rem] bg-mist text-ink">
                <div className="flex min-h-0 flex-1">
                  {/* main screen */}
                  <div key={active} className={`w-full shrink-0 animate-fade overflow-hidden sm:w-[380px] ${tab.dark ? 'bg-ink text-white' : ''}`}>
                    <div className="h-full pt-3">{tab.screen}</div>
                  </div>
                  {/* companion panel */}
                  <div className="hidden min-w-0 flex-1 flex-col border-l border-ink/6 sm:flex">
                    <div className="flex items-center justify-between px-4 pt-4">
                      <Wordmark className="text-[14px] font-bold" />
                      <p className="font-mono text-[9px] tracking-widest text-slate uppercase">{active === 'community' ? 'Your day' : 'Your gym community'}</p>
                    </div>
                    <div className="min-h-0 flex-1 overflow-hidden">{active === 'community' ? <MemberDashboard /> : <CommunityFeed compact />}</div>
                  </div>
                </div>
                {/* bottom nav */}
                <nav aria-hidden="true" className="grid h-16 shrink-0 grid-cols-6 gap-1 border-t border-ink/6 bg-white px-2 py-1.5 shadow-[0_-8px_24px_-16px_rgb(10_18_48/0.25)]">
                  {bottomNav.map(({ id, label, Icon }) => {
                    const on = navFor[active] === id
                    return (
                      <span
                        key={id}
                        className={`flex flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-medium transition-colors ${on ? 'bg-gradient-to-br from-electric to-violet text-white shadow-md' : 'text-ink'}`}
                      >
                        <Icon width={18} height={18} />
                        {label}
                      </span>
                    )
                  })}
                </nav>
              </div>
            </div>
          )}
          <div className="h-12" />
          {/* fade bottom */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent lg:h-12" />
        </div>
      </div>
    </section>
  )
}
