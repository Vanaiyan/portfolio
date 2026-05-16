import { useEffect, useRef, useState } from 'react'

export default function TheVoid() {
  const cardRef = useRef(null)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  // Intersection Observer for reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // 3D tilt on mouse move
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      card.style.transform = `
        rotateY(${x * 6}deg) 
        rotateX(${-y * 6}deg)
        translateZ(15px)
      `
    }

    const handleMouseLeave = () => {
      card.style.transform = 'rotateY(0) rotateX(0) translateZ(0)'
    }

    card.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      card.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section
      className={`section void-section ${isVisible ? 'visible' : ''}`}
      id="void"
      ref={sectionRef}
    >
      <span className="section-label">The Void</span>

      <div className={`void-layout reveal ${isVisible ? 'visible' : ''}`} ref={cardRef}>
        {/* ── Left Column: Bio + Info Pills ── */}
        <div className="void-left">
          <div className="void-card-inner">
            <h2 className="void-heading">
              About <em>Me</em>
            </h2>
            <p className="void-tagline">Get to know the person behind the code</p>

            <p className="void-bio">
              Confident and self-driven software engineer with hands-on experience building and maintaining
              <em> enterprise-grade backend systems</em> at{' '}
              <em>iVedha Inc</em>. Proven ability to deliver in fast-paced, collaborative environments
              with a focus on performance, reliability, and continuous growth.
              Currently completing a <em>BSc (Hons) in IT</em> at the University of Moratuwa.
            </p>

            <div className="void-info-pills">
              <div className="void-info-pill">
                <span className="void-pill-icon">📍</span>
                <div>
                  <span className="void-pill-label">Based In</span>
                  <span className="void-pill-value">Jaffna, Sri Lanka</span>
                </div>
              </div>
              <div className="void-info-pill">
                <span className="void-pill-icon">💼</span>
                <div>
                  <span className="void-pill-label">Currently At</span>
                  <span className="void-pill-value">iVedha Inc</span>
                </div>
              </div>
              <div className="void-info-pill">
                <span className="void-pill-icon">🌐</span>
                <div>
                  <span className="void-pill-label">Languages</span>
                  <span className="void-pill-value">English (Professional), Tamil (Native)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right Column: Personality + Interests ── */}
        <div className="void-right">
          <div className="void-trait-card">
            <h3 className="void-trait-heading">
              <span className="void-trait-accent" />
              What Defines Me
            </h3>
            <ul className="void-trait-list">
              <li>Ambitious, disciplined, and self-driven</li>
              <li>Strong focus on performance & reliability</li>
              <li>Collaborative team player with leadership experience</li>
              <li>Committed to continuous learning & growth</li>
              <li>CGPA 3.6 / 4.0 · A/L Z-Score 1.832</li>
            </ul>
          </div>

          <div className="void-trait-card">
            <h3 className="void-trait-heading">
              <span className="void-trait-accent" />
              Interests & Passions
            </h3>
            <div className="void-interest-tags">
              {/* <span>AR Rahman & Harris Jayaraj 🎵</span> */}
              <span>Hackathons & coding challenges</span>
              <span>Web & Mobile Development</span>
              <span>AI/ML & New Technologies</span>
              <span>Photography</span>
              <span>AIESEC & Community</span>
            </div>
          </div>

          <div className="void-trait-card void-trait-card--small">
            <h3 className="void-trait-heading">
              <span className="void-trait-accent" />
              Extra-Curricular
            </h3>
            <ul className="void-trait-list">
              <li>First Year Batch Representative — 2022/2023</li>
              <li>Company Coordinator — GTN (Career Fair 2024)</li>
              <li>AIESEC Colombo South — OCV 2022/2023</li>
              <li>MoraSpirit News Operation Pillar — 2023–Present</li>
              <li>FIT Moments Photography Pillar — 2022–Present</li>
              <li>Cavel Club — 2022–Present</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

