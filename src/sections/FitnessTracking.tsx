import { PhoneFrame } from '../components/Frames'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Camera, Droplet, Pencil, Pie, Trend } from '../components/icons'
import { FoodScanScreen, HydrationScreen, MacrosScreen } from '../components/mockups/Nutrition'

const tools = [
  { icon: Camera, label: 'AI food & calorie scanning' },
  { icon: Pie, label: 'Calories & macronutrients' },
  { icon: Pencil, label: 'Manual food logging' },
  { icon: Droplet, label: 'Hydration & reminders' },
  { icon: Trend, label: 'Personal progress' },
]

export function FitnessTracking() {
  return (
    <section aria-labelledby="ft-title" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="bg-dots-dark absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="ft-title"
          eyebrow="Personal tools"
          title={
            <>
              Your Fitness Journey, <span className="text-gradient">All in One Place.</span>
            </>
          }
          lead="Personal tools that complement your community, not replace it. Log what fuels your training without leaving the app where your people are."
        />

        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {tools.map(({ icon: I, label }) => (
            <li key={label} className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-ink/6">
              <I width={16} height={16} className="text-electric" />
              {label}
            </li>
          ))}
        </ul>

        <div className="relative mt-16 flex flex-col items-center justify-center gap-8 md:flex-row md:items-end md:gap-0">
          <Reveal className="md:translate-x-6 md:-rotate-6">
            <PhoneFrame className="w-[250px]">
              <div className="h-[500px]">
                <FoodScanScreen />
              </div>
            </PhoneFrame>
          </Reveal>
          <Reveal delay={120} className="z-10 md:-translate-y-10">
            <PhoneFrame className="w-[270px]">
              <div className="h-[540px]">
                <MacrosScreen />
              </div>
            </PhoneFrame>
          </Reveal>
          <Reveal delay={240} className="md:-translate-x-6 md:rotate-6">
            <PhoneFrame dark className="w-[250px]">
              <div className="h-[500px]">
                <HydrationScreen />
              </div>
            </PhoneFrame>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
