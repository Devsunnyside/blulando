import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import markImg from '../assets/b-bull-mark.png'
import { ArrowRight, Close, Menu } from '../components/icons'
import { useModal } from '../lib/modal'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'For Members', href: '#members' },
  { label: 'For Gyms', href: '#gyms' },
  { label: 'Rewards & Partners', href: '#rewards' },
  { label: 'About Us', href: '#about' },
]

export function Navbar() {
  const open = useModal()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('#home')
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!menu) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      menuBtn.current?.focus()
    }
  }, [menu])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/80 shadow-[0_1px_0_rgb(10_18_48/0.06),0_10px_30px_-20px_rgb(10_18_48/0.3)] backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="mx-auto grid h-[72px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
                <a href="#home" aria-label="Bluarena home" className="col-start-2 row-start-1 shrink-0">
          <span className="inline-flex items-center gap-2">
            <img src={markImg} alt="" width={162} height={164} className="h-9 w-auto" />
            <span className="font-display text-[26px] leading-none font-extrabold tracking-[-0.04em] text-ink">bluarena</span>
          </span>
        </a>
        <ul className="col-start-1 row-start-1 hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`relative rounded-full px-2.5 py-2 text-[13px] font-medium xl:px-3.5 xl:text-[14px] transition-colors ${
                  active === l.href ? 'text-ink' : 'text-slate hover:text-ink'
                }`}
              >
                {l.label}
                {active === l.href && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-electric" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="col-start-3 row-start-1 hidden items-center justify-end gap-2 lg:flex">
          <Button variant="ghost" onClick={() => open('login')}>
            Login
          </Button>
          <Button onClick={() => open('join')}>
            Get Started <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
        <button
          ref={menuBtn}
          type="button"
          className="col-start-3 row-start-1 ml-auto flex size-10 items-center justify-center rounded-full text-ink ring-1 ring-ink/10 lg:hidden"
          aria-label="Open menu"
          aria-expanded={menu}
          onClick={() => setMenu(true)}
        >
          <Menu />
        </button>
      </nav>

      {menu && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between px-5 sm:px-8">
            <span className="inline-flex items-center gap-2">
            <img src={markImg} alt="" width={162} height={164} className="h-9 w-auto" />
            <span className="font-display text-[26px] leading-none font-extrabold tracking-[-0.04em] text-ink">ranabhatta</span>
          </span>
            <button
              type="button"
              autoFocus
              className="flex size-10 items-center justify-center rounded-full ring-1 ring-ink/10"
              aria-label="Close menu"
              onClick={() => setMenu(false)}
            >
              <Close />
            </button>
          </div>
          <ul className="flex flex-1 flex-col gap-1 px-5 pt-6 sm:px-8">
            {navLinks.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenu(false)}
                  className="flex items-baseline gap-4 border-b border-ink/6 py-4 font-display text-3xl font-bold tracking-tight"
                >
                  <span className="font-mono text-xs text-violet">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 p-5 sm:p-8">
            <Button variant="secondary" size="lg" className="flex-1" onClick={() => (setMenu(false), open('login'))}>
              Login
            </Button>
            <Button size="lg" className="flex-1" onClick={() => (setMenu(false), open('join'))}>
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
