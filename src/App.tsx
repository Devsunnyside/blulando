import { useCallback, useState } from 'react'
import { CtaModal } from './components/CtaModal'
import { ModalContext, type ModalKind, type ModalOptions } from './lib/modal'
import { Ecosystem } from './sections/Ecosystem'
import { FinalCta } from './sections/FinalCta'
import { FitnessTracking } from './sections/FitnessTracking'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { KeyValues } from './sections/KeyValues'
import { MidCta } from './sections/MidCta'
import { Navbar } from './sections/Navbar'
import { Showcase } from './sections/Showcase'
import { SocialProof } from './sections/SocialProof'
import { WhyBluarena } from './sections/WhyBluarena'

export default function App() {
  const [modal, setModal] = useState<{ kind: ModalKind; role?: string } | null>(null)
  const open = useCallback((kind: ModalKind, opts?: ModalOptions) => setModal({ kind, role: opts?.role }), [])
  const close = useCallback(() => setModal(null), [])

  return (
    <ModalContext.Provider value={open}>
      <a
        href="#main"
        className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Showcase />
        <Ecosystem />
        <KeyValues />
        <FitnessTracking />
        <MidCta />
        <SocialProof />
        <WhyBluarena />
        <FinalCta />
      </main>
      <Footer />
      {modal && <CtaModal kind={modal.kind} role={modal.role} onClose={close} onSwitch={(k) => setModal({ kind: k })} />}
    </ModalContext.Provider>
  )
}
