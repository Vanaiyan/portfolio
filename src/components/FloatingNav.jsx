import { useState, useEffect, useRef, useCallback } from 'react'

const NAV_ITEMS = [
  { label: 'Intro', id: 'intro' },
  { label: 'Void', id: 'void' },
  { label: 'Arsenal', id: 'arsenal' },
  { label: 'Chronicles', id: 'chronicles' },
  { label: 'Experiments', id: 'experiments' },
  { label: 'Signal', id: 'signal' },
]

export default function FloatingNav() {
  const [activeSection, setActiveSection] = useState('intro')
  const [isMobile, setIsMobile] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const observerRef = useRef(null)

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.getElementById(item.id)).filter(Boolean)

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { threshold: 0.3, rootMargin: '-10% 0px -10% 0px' }
    )

    sections.forEach(s => observerRef.current.observe(s))
    return () => observerRef.current?.disconnect()
  }, [])

  const handleNavClick = useCallback((e, id) => {
    e.preventDefault()
    setIsExpanded(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // Desktop: horizontal pill bar
  // Mobile: collapsible hamburger → expands upward
  return (
    <nav className="floating-nav" aria-label="Section navigation">
      {/* Desktop nav — always visible on desktop */}
      <div className="floating-nav__desktop">
        <div className="floating-nav__pill">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`floating-nav__link ${activeSection === item.id ? 'floating-nav__link--active' : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile nav — hamburger that expands upward */}
      <div className="floating-nav__mobile">
        <div className={`floating-nav__mobile-menu ${isExpanded ? 'floating-nav__mobile-menu--open' : ''}`}>
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`floating-nav__mobile-link ${activeSection === item.id ? 'floating-nav__mobile-link--active' : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{ transitionDelay: isExpanded ? `${i * 0.04}s` : '0s' }}
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          className="floating-nav__toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          aria-label="Toggle navigation menu"
        >
          <span className={`floating-nav__hamburger ${isExpanded ? 'floating-nav__hamburger--open' : ''}`}>
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </nav>
  )
}
