import heroImg from '../assets/hero-athlete.png'
import { Button } from '../components/Button'
import { PhoneFrame } from '../components/Frames'
import { ArrowRight, Flame, Ticket } from '../components/icons'
import { BadgeArt } from '../components/mockups/BadgeArt'
import { CommunityFeed } from '../components/mockups/CommunityFeed'
import { useModal } from '../lib/modal'

export function Hero() {
  const open = useModal()
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      {/* atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dots-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-40 right-[-10%] size-[640px] rounded-full bg-electric/18 blur-[120px]" />
        <div className="absolute top-[30%] left-[-12%] size-[520px] rounded-full bg-violet/14 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-8 lg:pt-20 lg:pb-28">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-white py-1 pr-3.5 pl-1 text-[13px] font-medium text-ink shadow-sm ring-1 ring-ink/8">
            <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase">New</span>
            Beyond Fitness. Built on Community.
          </span>
          <h1
            id="hero-title"
            className="mt-7 font-display text-[3.1rem] leading-[0.95] font-extrabold tracking-[-0.045em] text-balance text-ink sm:text-7xl lg:text-[5.6rem]"
          >
            Different Paths. Shared Spirit. <span className="text-gradient">Infinite Possibilities.</span>
          </h1>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" onClick={() => open('join')}>
              Join Bluarena <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => open('partner')}>
              Partner With Us
            </Button>
          </div>
          <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-ink/8 pt-6">
            {[
              ['Members', 'Connect & compete'],
              ['Gyms', 'Engage & retain'],
              ['Local brands', 'Reward & reach'],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-[15px] font-bold">{t}</dt>
                <dd className="text-[13px] text-slate">{d}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* layered composition */}
        <div className="relative mx-auto h-[540px] w-full max-w-[520px] sm:h-[620px]">
          <div className="absolute top-0 right-0 h-[88%] w-[78%] overflow-hidden rounded-[2.5rem] shadow-[0_50px_100px_-40px_rgb(6_11_34/0.7)]">
            <img
              src={heroImg}
              alt="Athlete in a cap mid-movement under dramatic low light, motion trails behind him"
              width={1080}
              height={1440}
              fetchPriority="high"
              className="size-full object-cover object-[center_35%]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 font-mono uppercase">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_35%,rgb(6_11_34/0.85))]" />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-electric/10 mix-blend-color" />
              <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:24px_24px]" />
              <div className="absolute top-4 right-4 rounded-md px-2 py-1 text-[9px] leading-relaxed tracking-[0.2em] text-white/40 ring-1 ring-white/10">
                Bluarena // Check-in<br />Node-021
              </div>
              <div className="absolute bottom-[34%] left-4 rounded-md px-2 py-1 text-[9px] leading-relaxed tracking-[0.2em] text-white/40 ring-1 ring-white/10">
                Streak 21D<br />Lvl 07
              </div>
              <p className="absolute top-[45%] inset-x-0 px-4 text-center text-[11px] tracking-[0.25em] text-white/90 [text-shadow:0_2px_12px_rgb(0_0_0/0.8)] sm:text-[13px]">
                Train together. Grow together.
              </p>
              <p className="absolute right-4 bottom-[30%] text-[9px] tracking-[0.2em] text-white/80">Community. Consistency.</p>
            </div>
          </div>

          {/* connected gyms node chip */}
          <div className="absolute top-8 right-[-4px] hidden animate-float-slow rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-ink/6 backdrop-blur sm:block">
            <svg viewBox="0 0 120 56" className="h-14 w-[120px]" aria-hidden="true">
              <g stroke="#2F6BFF" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="3 3" className="[&>line]:animate-dash">
                <line x1="20" y1="28" x2="60" y2="12" />
                <line x1="60" y1="12" x2="100" y2="30" />
                <line x1="20" y1="28" x2="64" y2="46" />
                <line x1="64" y1="46" x2="100" y2="30" />
              </g>
              <circle cx="20" cy="28" r="7" fill="#2F6BFF" />
              <circle cx="60" cy="12" r="6" fill="#7B5CFF" />
              <circle cx="100" cy="30" r="7" fill="#4CC9FF" />
              <circle cx="64" cy="46" r="5" fill="#0A1230" />
            </svg>
            <p className="mt-1 text-[11px] font-semibold text-ink">Connected gym communities</p>
          </div>

          <PhoneFrame className="absolute bottom-0 left-0 w-[230px] animate-float sm:w-[260px]">
            <div className="h-[420px] sm:h-[470px]">
              <CommunityFeed compact />
            </div>
          </PhoneFrame>

          {/* streak chip */}
          <div className="absolute top-[22%] left-[-8px] flex items-center gap-3 rounded-2xl bg-ink p-3 pr-4 text-white shadow-2xl sm:left-[-24px]">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#FF8A4C]/15 text-[#FF8A4C]">
              <Flame />
            </span>
            <div className="leading-tight">
              <p className="font-display text-xl font-extrabold">21 days</p>
              <p className="text-[11px] text-white/60">streak · keep it alive</p>
            </div>
          </div>

          {/* badge chip */}
          <div className="absolute right-[6%] bottom-[22%] flex animate-float items-center gap-2.5 rounded-2xl bg-white p-2.5 pr-4 shadow-xl ring-1 ring-ink/6 [animation-delay:-3s]">
            <BadgeArt kind="thirupathi" className="h-14 w-12" />
            <div className="leading-tight">
              <p className="font-mono text-[9px] tracking-widest text-violet uppercase">Unlocked</p>
              <p className="font-display text-[15px] font-bold text-ink">Thirupathi</p>
            </div>
          </div>

          {/* coupon chip */}
          <div className="absolute right-[-4px] bottom-2 flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-violet py-2 pr-4 pl-2.5 text-[12px] font-semibold text-white shadow-xl">
            <Ticket width={16} height={16} /> 20% off local apparel
          </div>
        </div>
      </div>
    </section>
  )
}
