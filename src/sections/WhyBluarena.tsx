import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Dumbbell, Medal, Store, Ticket, Trophy, Users } from '../components/icons'

const problems = [
  {
    icon: Users,
    who: 'Members',
    text: 'Traditional gym experiences revolve around solo workouts, with little digital community to keep people coming back.',
  },
  {
    icon: Dumbbell,
    who: 'Independent gyms',
    text: 'Smaller gyms need accessible tools to improve engagement and retention without enterprise software budgets.',
  },
  {
    icon: Store,
    who: 'Regional brands',
    text: 'Local apparel and nutrition brands need better ways to reach the active, relevant customers right in their area.',
  },
]

const flow = [
  { icon: Users, label: 'Members' },
  { icon: Dumbbell, label: 'Gym Communities' },
  { icon: Trophy, label: 'Fitness Challenges' },
  { icon: Medal, label: 'Achievements' },
  { icon: Ticket, label: 'Local Brand Rewards' },
]

export function WhyBluarena() {
  return (
    <section id="about" aria-labelledby="why-title" className="bg-abyss py-24 text-white sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          dark
          id="why-title"
          eyebrow="Why Bluarena"
          title="Building More Than a Fitness Platform."
          lead="Fitness has always been social at heart. The tools around it just haven't caught up. Bluarena brings three groups who need each other into one loop."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 md:grid-cols-3">
          {problems.map(({ icon: I, who, text }, i) => (
            <Reveal key={who} delay={i * 100} className="bg-abyss p-8">
              <I width={22} height={22} className="text-glow" />
              <h3 className="mt-5 font-display text-xl font-bold">{who}</h3>
              <p className="mt-2 leading-relaxed text-white/60">{text}</p>
            </Reveal>
          ))}
        </div>

        {/* ecosystem flow */}
        <Reveal className="mt-20">
          <ol className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-0">
            <svg aria-hidden="true" className="absolute top-8 left-[10%] hidden h-1 w-[80%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
              <line x1="0" y1="1" x2="100" y2="1" stroke="url(#flow-g)" strokeWidth="2" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" className="animate-dash" />
              <defs>
                <linearGradient id="flow-g">
                  <stop stopColor="#2F6BFF" />
                  <stop offset="1" stopColor="#7B5CFF" />
                </linearGradient>
              </defs>
            </svg>
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-8 w-px border-l border-dashed border-white/20 md:hidden" />
            {flow.map(({ icon: I, label }, i) => (
              <li key={label} className="relative flex items-center gap-5 md:w-1/5 md:flex-col md:gap-4 md:text-center">
                <span
                  className={`flex size-16 shrink-0 items-center justify-center rounded-2xl ring-1 ring-white/15 ${
                    i === flow.length - 1 ? 'bg-gradient-to-br from-electric to-violet' : 'bg-ink'
                  }`}
                >
                  <I width={26} height={26} />
                </span>
                <div>
                  <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                  <p className="font-display text-lg font-bold">{label}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center">
          <p className="font-display text-2xl leading-snug font-semibold text-balance sm:text-3xl">
            When members show up, gyms thrive. When gyms thrive, local businesses grow.{' '}
            <span className="text-white/45">That's how we strengthen regional fitness communities, one check-in at a time.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
