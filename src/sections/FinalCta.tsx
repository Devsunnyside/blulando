import { Button } from '../components/Button'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { ArrowRight, Dumbbell, Store, UserCircle } from '../components/icons'
import { useModal } from '../lib/modal'

export function FinalCta() {
  const open = useModal()
  const chips = [
    { icon: UserCircle, label: "I'm a fitness enthusiast", action: () => open('join', { role: 'Member' }) },
    { icon: Dumbbell, label: 'I own a gym', action: () => open('partner', { role: 'Gym' }) },
    { icon: Store, label: 'I run a local brand', action: () => open('partner', { role: 'Apparel' }) },
  ]
  return (
    <section aria-labelledby="final-cta" className="px-3 py-24 sm:px-5 sm:py-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-lilac via-white to-[#e3ecff] px-6 py-20 text-center ring-1 ring-ink/6 sm:px-12 lg:rounded-[3rem]">
        <div aria-hidden="true" className="bg-dots-dark absolute inset-0 [mask-image:radial-gradient(ellipse,black,transparent_70%)]" />
        <div className="relative flex flex-col items-center">
          <LogoMark className="size-14" />
          <h2 id="final-cta" className="mt-8 max-w-3xl font-display text-[2.6rem] leading-[0.98] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
            Your Fitness Community <span className="text-gradient">Starts Here.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-slate">
            Whether you're a fitness enthusiast, gym owner or local fitness brand, there's a place for you in Bluarena.
          </p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" onClick={() => open('join')}>
              Get Started <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => open('partner')}>
              Partner With Bluarena
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {chips.map(({ icon: I, label, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                className="flex cursor-pointer items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-ink ring-1 ring-ink/8 transition-all hover:-translate-y-0.5 hover:ring-electric/40"
              >
                <I width={16} height={16} className="text-violet" /> {label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
