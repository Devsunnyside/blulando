import communityImg from '../assets/statue-back.jpg'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Dumbbell, Store, UserCircle } from '../components/icons'

function PlaceholderTag({ children = 'Placeholder' }: { children?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-violet/40 bg-lilac/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-violet uppercase">
      {children}
    </span>
  )
}

const voices = [
  { icon: UserCircle, who: 'Member story', role: 'Pilot gym member' },
  { icon: Dumbbell, who: 'Gym owner feedback', role: 'Pilot gym owner' },
  { icon: Store, who: 'Local brand partnership', role: 'Regional brand partner' },
]

export function SocialProof() {
  return (
    <section aria-labelledby="sp-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        id="sp-title"
        eyebrow="Social proof"
        title={
          <>
            Real Communities. <span className="text-gradient">Real Progress.</span>
          </>
        }
        lead="Bluarena is in its early stages. We'll only show real stories and real numbers, so these spaces are reserved for our first pilot communities."
      />

      {/* case study */}
      <Reveal className="mt-16">
        <article className="relative grid overflow-hidden rounded-[2.5rem] bg-black text-white ring-1 ring-white/10 lg:grid-cols-2">
          <div className="relative min-h-[280px]">
            <img
              src={communityImg}
              alt="Marble statue of a muscular figure seen from behind under dramatic low light"
              width={736}
              height={414}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black max-lg:bg-gradient-to-t" />
          </div>
          <div className="relative flex flex-col justify-center gap-5 p-8 sm:p-12">
            <span className="inline-flex w-fit items-center rounded-full border border-dashed border-white/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-glow uppercase">
              Placeholder · Pilot case study
            </span>
            <h3 className="font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">Our first gym pilot story will live here.</h3>
            <p className="text-white/65">
              Once our founding gyms go live, this case study will share what changed for their community, from attendance and engagement to how
              members connected with each other.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {['Visit frequency', 'Member retention', 'Community posts'].map((l) => (
                <div key={l}>
                  <dt className="text-[12px] text-white/50">{l}</dt>
                  <dd className="font-display text-3xl font-bold text-white/30">—</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </Reveal>

      {/* testimonial slots */}
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {voices.map(({ icon: I, who, role }, i) => (
          <Reveal key={who} delay={i * 100}>
            <article className="flex h-full flex-col rounded-[2rem] border-2 border-dashed border-ink/10 p-7 transition-colors hover:border-violet/30">
              <PlaceholderTag>Placeholder · Coming soon</PlaceholderTag>
              <p className="mt-6 font-display text-lg font-semibold text-ink">{who}</p>
              <div className="mt-3 flex flex-col gap-2" aria-hidden="true">
                <span className="h-2.5 w-full rounded-full bg-ink/6" />
                <span className="h-2.5 w-11/12 rounded-full bg-ink/6" />
                <span className="h-2.5 w-3/4 rounded-full bg-ink/6" />
              </div>
              <span className="sr-only">Testimonial not yet available.</span>
              <div className="mt-auto flex items-center gap-3 pt-8">
                <span className="flex size-10 items-center justify-center rounded-full bg-lilac text-violet">
                  <I width={18} height={18} />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Name pending</p>
                  <p className="text-[13px] text-slate">{role}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* stats strip */}
      <Reveal className="mt-5">
        <ul className="grid divide-ink/8 rounded-[2rem] bg-mist sm:grid-cols-3 sm:divide-x">
          {['Active community members', 'Partner gyms', 'Rewards redeemed'].map((l) => (
            <li key={l} className="flex flex-col items-center gap-1 px-6 py-8 text-center">
              <span className="font-display text-5xl font-bold text-ink/20" aria-hidden="true">
                —
              </span>
              <span className="text-sm font-medium">{l}</span>
              <p className="font-mono text-[10px] tracking-wider text-slate uppercase">Awaiting pilot data</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
