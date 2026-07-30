import { useRef } from 'react'
import DecorativeOverlays from './components/DecorativeOverlays.jsx'
import MainNav from './components/MainNav.jsx'
import ParticleField from './three/ParticleField.jsx'
import InceptionSection from './sections/InceptionSection.jsx'
import SymmetrySection from './sections/SymmetrySection.jsx'
import TranscendenceHero from './sections/TranscendenceHero.jsx'
import SpotlightSection from './sections/SpotlightSection.jsx'
import CtaSection from './sections/CtaSection.jsx'
import { useScrollTimeline } from './hooks/useScrollTimeline.js'

export default function App() {
  const scrollWrapperRef = useRef(null)
  const particleFieldRef = useRef(null)

  useScrollTimeline({ scrollWrapperRef, particleFieldRef })

  return (
    <>
      <DecorativeOverlays />
      <MainNav />
      <ParticleField ref={particleFieldRef} />
      <div
        id="white-reveal-overlay"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          background: '#FFFFFF',
          zIndex: 3,
          transform: 'translateY(100%)',
          pointerEvents: 'none',
        }}
      />
      <div className="editorial-layer" id="scroll-wrapper" ref={scrollWrapperRef}>
        <InceptionSection />
        <SymmetrySection />
        <TranscendenceHero />
        <SpotlightSection />
      </div>
      <CtaSection />
    </>
  )
}
