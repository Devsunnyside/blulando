import markImg from '../assets/b-bull-mark.png'
import { Instagram, LinkedIn, Mail, Pin, Pinterest } from '../components/icons'

const cols = [
  { title: 'Platform', links: [['For Members', '#members'], ['For Gyms', '#gyms'], ['Rewards', '#rewards'], ['Community', '#ecosystem']] },
  { title: 'Company', links: [['About Us', '#about'], ['Our Vision', '#about'], ['Contact', '#contact']] },
  { title: 'Legal', links: [['Privacy Policy', '#'], ['Terms & Conditions', '#'], ['Cookie Policy', '#']] },
]

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-10 sm:px-8 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <span className="inline-flex items-center gap-2">
            <img src={markImg} alt="" width={162} height={164} className="h-9 w-auto" />
            <span className="font-display text-[26px] leading-none font-extrabold tracking-[-0.04em] text-white">bluarena</span>
          </span>
          <p className="mt-5 max-w-xs font-display text-xl font-semibold text-white/85">Beyond Fitness. Built on Community.</p>
          <ul className="mt-6 flex flex-col gap-2 text-sm text-white/55">
            <li className="flex items-center gap-2">
              <Mail width={16} height={16} />
              <a href="mailto:saffrontic@gmail.com" className="transition-colors hover:text-white">
                saffrontic@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Pin width={16} height={16} /> Gangtok, Sikkim
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {[
              [Instagram, 'Instagram'],
              [LinkedIn, 'LinkedIn'],
              [Pinterest, 'Pinterest'],
            ].map(([I, label]) => {
              const Icon = I as typeof Instagram
              return (
                <a
                  key={label as string}
                  href="#"
                  aria-label={`Bluarena on ${label}`}
                  className="flex size-10 items-center justify-center rounded-full bg-white/6 text-white/80 ring-1 ring-white/10 transition-colors hover:bg-electric hover:text-white"
                >
                  <Icon width={18} height={18} />
                </a>
              )
            })}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] text-white/45 uppercase">{c.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {c.links.map(([l, h]) => (
                  <li key={l}>
                    <a href={h} className="text-[15px] text-white/80 transition-colors hover:text-glow">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-[13px] text-white/45 sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Bluarena. All rights reserved.</p>
        <p>Where fitness becomes a community.</p>
      </div>
      <p aria-hidden="true" className="overflow-hidden text-center font-display text-[22vw] leading-[0.75] font-extrabold tracking-[-0.06em] text-white/[0.04] select-none">
        bluarena
      </p>
    </footer>
  )
}
