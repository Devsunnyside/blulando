import { Avatar } from '../components/Frames'
import sikhAv from '../assets/avatars/sikh.webp'
import durgaAv from '../assets/avatars/durga.webp'
import apsaraAv from '../assets/avatars/apsara.webp'
import chiefAv from '../assets/avatars/chief.webp'
import hatAv from '../assets/avatars/hat.webp'

const avatarImgs = [sikhAv, durgaAv, apsaraAv, chiefAv, hatAv]
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Store, Ticket } from '../components/icons'

export function Ecosystem() {
  return (
    <section id="ecosystem" aria-labelledby="eco-title" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        id="eco-title"
        eyebrow="The ecosystem"
        title={
          <>
            One Ecosystem. <span className="text-gradient">Three Powerful Connections.</span>
          </>
        }
        lead="Bluarena isn't built for one side of the gym. It links the people who train, the places they train and the local brands that fuel them."
      />

      <div className="relative mt-16 grid gap-5 lg:grid-cols-3">
        {/* connecting line */}
        <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 left-0 hidden h-4 w-full -translate-y-1/2 lg:block" preserveAspectRatio="none" viewBox="0 0 100 4">
          <line x1="5" y1="2" x2="95" y2="2" stroke="#2F6BFF" strokeOpacity=".35" strokeWidth=".3" strokeDasharray="1 1" />
        </svg>

        <Reveal className="relative">
          <article className="group flex h-full flex-col rounded-[2rem] bg-mist p-8 ring-1 ring-ink/6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(47_107_255/0.45)]">
            <span className="font-mono text-sm font-semibold text-electric">01</span>
            <div className="mt-8 flex -space-x-3">
              {['Durga', 'Gopala', 'Meera', 'Arjun', 'Ranabhatta'].map((n, i) => (
                <Avatar key={n} name={n} hue={190 + i * 18} size="size-12" src={avatarImgs[i]} />
              ))}
              <span className="flex size-12 items-center justify-center rounded-full bg-white font-mono text-[11px] font-semibold text-slate ring-2 ring-white">
                +you
              </span>
            </div>
            <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">Members</h3>
            <p className="mt-3 leading-relaxed text-slate">
              A place to track progress, build consistency, earn achievements and connect with fellow fitness enthusiasts.
            </p>
          </article>
        </Reveal>

        <Reveal delay={120} className="relative">
          <article className="group flex h-full flex-col rounded-[2rem] bg-ink p-8 text-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(10_18_48/0.8)]">
            <span className="font-mono text-sm font-semibold text-glow">02</span>
            <div className="mt-8 flex h-12 items-end gap-1.5" aria-hidden="true">
              {[40, 62, 50, 78, 66, 92, 74, 100].map((h, i) => (
                <span
                  key={i}
                  className="w-full rounded-t-md bg-gradient-to-t from-electric to-glow opacity-80 transition-all duration-500 group-hover:opacity-100"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">Gyms & Fitness Clubs</h3>
            <p className="mt-3 leading-relaxed text-white/65">Tools to manage attendance, memberships, member engagement and gym communities.</p>
          </article>
        </Reveal>

        <Reveal delay={240} className="relative">
          <article className="group flex h-full flex-col rounded-[2rem] bg-gradient-to-br from-violet to-[#5a3df0] p-8 text-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgb(123_92_255/0.8)]">
            <span className="font-mono text-sm font-semibold text-lilac">03</span>
            <div className="mt-8 flex h-12 items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                <Store />
              </span>
              <span className="flex h-12 items-center gap-2 rounded-2xl border border-dashed border-white/40 px-4 text-sm font-semibold transition-transform duration-500 group-hover:rotate-[-3deg]">
                <Ticket width={18} height={18} /> Member reward
              </span>
            </div>
            <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">Local Fitness Businesses</h3>
            <p className="mt-3 leading-relaxed text-white/75">
              A platform for regional apparel, nutrition and fitness brands to connect with an active fitness audience through exclusive offers and
              rewards.
            </p>
          </article>
        </Reveal>
      </div>

      <p className="mt-10 text-center text-sm text-slate">
        <span className="mr-2 inline-block rounded-full border border-dashed border-ink/20 px-2.5 py-0.5 font-mono text-[11px] uppercase">Coming soon</span>
        Founding partner gyms and brands will be announced here.
      </p>
    </section>
  )
}
