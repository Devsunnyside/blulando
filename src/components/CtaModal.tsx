import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import type { ModalKind } from '../lib/modal'
import { Button } from './Button'
import { LogoMark } from './Logo'
import { Check, Close } from './icons'

const copy: Record<ModalKind, { title: string; lead: string; cta: string; done: string; doneLead: string }> = {
  join: {
    title: 'Join Bluarena',
    lead: 'Be among the first members when Bluarena launches in your gym community.',
    cta: 'Join the waitlist',
    done: "You're on the list",
    doneLead: "We'll let you know as soon as Bluarena opens in your area.",
  },
  partner: {
    title: 'Partner with Bluarena',
    lead: 'Gyms and local fitness brands: help shape the ecosystem as a founding partner.',
    cta: 'Send partner request',
    done: "We'll be in touch",
    doneLead: 'Thanks for your interest. Our team will reach out to talk about a founding partnership.',
  },
  login: {
    title: 'Welcome back',
    lead: 'The Bluarena app is coming soon. Log in will be available at launch.',
    cta: 'Log in',
    done: 'Almost there',
    doneLead: "Accounts open at launch. Join the waitlist and you'll be first in.",
  },
}

const field =
  'h-12 w-full rounded-xl bg-mist px-4 text-[15px] text-ink ring-1 ring-ink/8 outline-none transition-shadow placeholder:text-slate/70 focus:bg-white focus:ring-2 focus:ring-electric'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-medium text-ink">{label}</span>
      {children}
    </label>
  )
}

export function CtaModal({ kind, role, onClose, onSwitch }: { kind: ModalKind; role?: string; onClose: () => void; onSwitch: (k: ModalKind) => void }) {
  const [done, setDone] = useState(false)
  const dialog = useRef<HTMLDivElement>(null)
  const c = copy[kind]

  useEffect(() => setDone(false), [kind])

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    dialog.current?.querySelector<HTMLElement>('input, select, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialog.current) {
        const els = dialog.current.querySelectorAll<HTMLElement>('button, input, select, a[href]')
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 animate-[fade_.25s_ease_both] bg-abyss/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-md animate-fade overflow-hidden rounded-t-[2rem] bg-white p-7 shadow-2xl sm:rounded-[2rem] sm:p-9"
      >
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-56 rounded-full bg-gradient-to-br from-electric/25 to-violet/25 blur-3xl" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 flex size-9 cursor-pointer items-center justify-center rounded-full text-slate ring-1 ring-ink/8 hover:text-ink"
        >
          <Close width={18} height={18} />
        </button>

        {done ? (
          <div className="relative flex flex-col items-center py-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-electric to-violet text-white">
              <Check width={30} height={30} strokeWidth={2.4} />
            </span>
            <h2 id="modal-title" className="mt-6 font-display text-3xl font-bold tracking-tight">
              {c.done}
            </h2>
            <p className="mt-2 text-slate">{c.doneLead}</p>
            {kind === 'login' ? (
              <Button size="lg" className="mt-8 w-full" onClick={() => onSwitch('join')}>
                Join the waitlist
              </Button>
            ) : (
              <Button size="lg" variant="secondary" className="mt-8 w-full" onClick={onClose}>
                Back to Bluarena
              </Button>
            )}
          </div>
        ) : (
          <form className="relative flex flex-col gap-4" onSubmit={submit}>
            <LogoMark className="size-10" />
            <div className="mt-1">
              <h2 id="modal-title" className="font-display text-3xl font-bold tracking-tight">
                {c.title}
              </h2>
              <p className="mt-1.5 text-[15px] text-slate">{c.lead}</p>
            </div>

            {kind === 'join' && (
              <>
                <Field label="Full name">
                  <input required name="name" autoComplete="name" className={field} placeholder="Arjun Sharma" />
                </Field>
                <Field label="Email">
                  <input required type="email" name="email" autoComplete="email" className={field} placeholder="you@example.com" />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Home gym (optional)">
                    <input name="gym" className={field} placeholder="Gym name" />
                  </Field>
                  <Field label="I am a">
                    <select name="role" defaultValue={role ?? 'Member'} className={field}>
                      <option>Member</option>
                      <option>Gym owner</option>
                      <option>Brand</option>
                    </select>
                  </Field>
                </div>
              </>
            )}

            {kind === 'partner' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Your name">
                    <input required name="name" autoComplete="name" className={field} />
                  </Field>
                  <Field label="Business type">
                    <select name="type" defaultValue={role ?? 'Gym'} className={field}>
                      <option>Gym</option>
                      <option>Apparel</option>
                      <option>Nutrition</option>
                      <option>Other</option>
                    </select>
                  </Field>
                </div>
                <Field label="Business name">
                  <input required name="business" autoComplete="organization" className={field} />
                </Field>
                <Field label="Work email">
                  <input required type="email" name="email" autoComplete="email" className={field} placeholder="you@business.com" />
                </Field>
              </>
            )}

            {kind === 'login' && (
              <>
                <Field label="Email">
                  <input required type="email" name="email" autoComplete="email" className={field} />
                </Field>
                <Field label="Password">
                  <input required type="password" name="password" autoComplete="current-password" className={field} />
                </Field>
              </>
            )}

            <Button type="submit" size="lg" className="mt-2 w-full">
              {c.cta}
            </Button>
            <p className="text-center text-[13px] text-slate">
              {kind === 'login' ? (
                <>
                  New here?{' '}
                  <button type="button" className="cursor-pointer font-semibold text-electric" onClick={() => onSwitch('join')}>
                    Join Bluarena
                  </button>
                </>
              ) : (
                'Preview only. No data is stored yet.'
              )}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
