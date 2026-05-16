import { useState, useEffect, useRef } from 'react'

const CONTACTS = [
  {
    label: 'Email',
    value: 'kvanaiyan2000@gmail.com',
    href: 'mailto:kvanaiyan2000@gmail.com',
    icon: '✉',
  },
  {
    label: 'Phone',
    value: '+9477 077 0304',
    href: 'tel:+94770770304',
    icon: '☎',
  },
  {
    label: 'LinkedIn',
    value: 'Vanaiyan Kirupagaran',
    href: 'https://www.linkedin.com/in/vanaiyan-kirupagaran',
    icon: '⟐',
  },
  {
    label: 'GitHub',
    value: 'Vanaiyan',
    href: 'https://github.com/Vanaiyan',
    icon: '⌂',
  },
]

export default function Signal() {
  const [isExpanded, setIsExpanded] = useState(false)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className={`section signal-section ${isVisible ? 'visible' : ''}`}
      id="signal"
      ref={sectionRef}
    >
      <span className="section-label">Signal</span>

      <button
        className={`signal-orb-trigger reveal ${isVisible ? 'visible' : ''}`}
        onClick={() => setIsExpanded(true)}
        aria-label="Open contact information"
      >
        <span>Connect</span>
      </button>

      {isExpanded && (
        <>
          <div className="signal-overlay" onClick={() => setIsExpanded(false)} />
          <div className="signal-expanded">
            <button
              className="signal-close"
              onClick={() => setIsExpanded(false)}
              aria-label="Close contact information"
            >
              ✕
            </button>

            <h3>// Establish Connection</h3>

            <div className="signal-links">
              {CONTACTS.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="signal-link"
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <span style={{ fontSize: '1.1rem' }}>{contact.icon}</span>
                  <div>
                    <div className="signal-link-label">{contact.label}</div>
                    <div className="signal-link-value">{contact.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <p className="signal-cta">Let's build something.</p>
          </div>
        </>
      )}
    </section>
  )
}
