import { useState, useEffect, lazy, Suspense } from 'react'
import './App.css'
import './styles/sections.css'
import './styles/responsive.css'

// Eagerly load lightweight components
import CursorGlow from './components/CursorGlow'
import ParticleField from './components/ParticleField'
import FloatingNav from './components/FloatingNav'
import IntroScene from './components/IntroScene'
import TheVoid from './components/TheVoid'
import Arsenal from './components/Arsenal'
import Chronicles from './components/Chronicles'
import Experiments from './components/Experiments'
import Signal from './components/Signal'

// Lazy load Three.js (heaviest dependency)
const ThreeScene = lazy(() => import('./components/ThreeScene'))

function App() {
  const [isMobile, setIsMobile] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Loading animation — show preloader for a brief moment
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* ── Preloader ── */}
      <div className={`preloader ${!isLoading ? 'preloader--done' : ''}`}>
        <div className="preloader__bar" />
        <div className="preloader__text">
          {'LOADING'.split('').map((char, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.08}s` }}>{char}</span>
          ))}
        </div>
      </div>

      {/* ── Background layers ── */}
      {!isMobile && (
        <Suspense fallback={null}>
          <ThreeScene />
        </Suspense>
      )}
      <ParticleField />
      <CursorGlow />

      {/* ── Content sections ── */}
      <main className={isLoading ? 'main--hidden' : 'main--visible'}>
        <IntroScene />
        <TheVoid />
        <Arsenal />
        <Chronicles />
        <Experiments />
        <Signal />
      </main>

      {/* ── Floating navigation ── */}
      {!isLoading && <FloatingNav />}
    </>
  )
}

export default App
