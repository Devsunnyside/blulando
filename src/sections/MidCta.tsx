import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { ArrowRight } from '../components/icons'
import { useModal } from '../lib/modal'

export function MidCta() {
  const open = useModal()
  return (
    <section aria-labelledby="mid-cta" className="relative overflow-hidden bg-electric py-24 text-white sm:py-28">
      <div aria-hidden="true" className="bg-dots absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-1/2 left-1/3 size-[700px] rounded-full bg-violet/60 blur-[140px]" />
      <div aria-hidden="true" className="absolute -bottom-1/2 -left-40 size-[500px] rounded-full bg-glow/40 blur-[120px]" />
      <Reveal className="relative mx-auto flex max-w-6xl flex-col items-start gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 id="mid-cta" className="font-display text-[2.7rem] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
            Don't Just Work Out. Become Part of Something Bigger.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Join a growing movement that connects fitness enthusiasts, local gyms and businesses through one shared ecosystem.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
          <Button size="lg" variant="light" onClick={() => open('join')}>
            Join Bluarena <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button size="lg" variant="outline-light" onClick={() => open('partner')}>
            Become a Partner
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
