import { useState, useEffect, useRef } from 'react'
import profileImg from '../assets/1710080924062-2.jpg'

const NAME = 'VANAIYAN'
const ROLE_TEXTS = [
  'Software Engineer',
  'Backend Developer',
  'Full-Stack Builder',
]

const FLOATING_BADGES = [
  { text: 'Backend Dev', x: -10, y: 15 },
  { text: 'Rust Developer', x: 75, y: 80 },
  { text: 'Full-Stack', x: -5, y: 70 },
]

export default function IntroScene() {
  const [lettersRevealed, setLettersRevealed] = useState(0)
  const [nameAssembled, setNameAssembled] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleText, setRoleText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [showContent, setShowContent] = useState(false)
  const typingRef = useRef(null)

  // Letter-by-letter name assembly
  useEffect(() => {
    const interval = setInterval(() => {
      setLettersRevealed((prev) => {
        if (prev >= NAME.length) {
          clearInterval(interval)
          setNameAssembled(true)
          return prev
        }
        return prev + 1
      })
    }, 120)

    return () => clearInterval(interval)
  }, [])

  // Show content after name assembles
  useEffect(() => {
    if (nameAssembled) {
      const timer = setTimeout(() => setShowContent(true), 300)
      return () => clearTimeout(timer)
    }
  }, [nameAssembled])

  // Cycling role typewriter
  useEffect(() => {
    if (!showContent) return

    const current = ROLE_TEXTS[roleIndex]
    const speed = isDeleting ? 30 : 60

    typingRef.current = setTimeout(() => {
      if (!isDeleting) {
        setRoleText(current.slice(0, roleText.length + 1))
        if (roleText.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setRoleText(current.slice(0, roleText.length - 1))
        if (roleText.length - 1 === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % ROLE_TEXTS.length)
        }
      }
    }, speed)

    return () => clearTimeout(typingRef.current)
  }, [showContent, roleText, isDeleting, roleIndex])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="intro-scene section" id="intro">
      <div className="intro-orb" aria-hidden="true" />

      <div className="intro-content">
        {/* ── Left: Text content ── */}
        <div className="intro-text-col">
          <div className={`intro-greeting ${showContent ? 'intro-greeting--visible' : ''}`}>
            <span className="intro-greeting-dot" />
            Hello there
          </div>

          <h1 className={`intro-name ${nameAssembled ? 'intro-name-assembled' : ''}`}>
            <span className="intro-name-im">I'm </span>
            {NAME.split('').map((char, i) => (
              <span
                key={i}
                className={`intro-letter ${i < lettersRevealed ? 'intro-letter-visible' : ''}`}
                data-char={char}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {char}
              </span>
            ))}
          </h1>

          <p className={`intro-role ${showContent ? 'intro-role--visible' : ''}`}>
            I am a <span className="intro-role-typed">{roleText}</span>
            <span className="intro-cursor-blink" aria-hidden="true" />
          </p>

          <p className={`intro-desc ${showContent ? 'intro-desc--visible' : ''}`}>
            From backend architecture to full-stack solutions, I build
            robust, scalable systems that power real products.
          </p>

          <div className={`intro-ctas ${showContent ? 'intro-ctas--visible' : ''}`}>
            <button className="intro-cta-primary" onClick={() => scrollTo('signal')}>
              Contact Me <span aria-hidden="true">→</span>
            </button>
            <button className="intro-cta-secondary" onClick={() => scrollTo('experiments')}>
              View Projects
            </button>
          </div>

          <div className={`intro-quick-info ${showContent ? 'intro-quick-info--visible' : ''}`}>
            <div className="intro-info-item">
              <span className="intro-info-label">EMAIL</span>
              <span className="intro-info-value">kvanaiyan2000@gmail.com</span>
            </div>
            <div className="intro-info-item">
              <span className="intro-info-label">LOCATION</span>
              <span className="intro-info-value">Jaffna, Sri Lanka</span>
            </div>
          </div>
        </div>

        {/* ── Right: Photo with floating badges ── */}
        <div className={`intro-photo-col ${showContent ? 'intro-photo-col--visible' : ''}`}>
          <div className="intro-photo-frame">
            <div className="intro-photo-glow" aria-hidden="true" />
            <img
              src={profileImg}
              alt="Vanaiyan Kirupagaran"
              className="intro-photo"
              loading="eager"
            />
            <div className="intro-photo-border" aria-hidden="true" />
          </div>

          {FLOATING_BADGES.map((badge, i) => (
            <div
              key={badge.text}
              className="intro-floating-badge"
              style={{
                left: `${badge.x}%`,
                top: `${badge.y}%`,
                animationDelay: `${i * 0.3 + 0.5}s`,
              }}
            >
              {badge.text}
            </div>
          ))}
        </div>
      </div>

      <div className="intro-scroll-hint" aria-hidden="true">
        <span>Scroll to explore</span>
        <div className="intro-chevron" />
      </div>
    </section>
  )
}
