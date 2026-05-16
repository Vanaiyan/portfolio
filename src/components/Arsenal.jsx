import { useEffect, useRef, useState, useCallback } from 'react'

const SKILL_CATEGORIES = [
  {
    name: 'Languages',
    icon: '⌨',
    skills: ['TypeScript', 'JavaScript', 'Java', 'C', 'Go', 'Rust'],
  },
  {
    name: 'Backend',
    icon: '⚙',
    skills: ['Node.js', 'Express', 'Go', 'Rust'],
  },
  {
    name: 'Frontend',
    icon: '🖥',
    skills: ['React', 'HTML/CSS'],
  },
  {
    name: 'Databases',
    icon: '🗄',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    name: 'DevOps & Tools',
    icon: '🔧',
    skills: ['Docker', 'GCP', 'Git', 'CI/CD'],
  },
  {
    name: 'Mobile & Other',
    icon: '📱',
    skills: ['Flutter', 'Firebase', 'REST APIs'],
  },
]

// Flat list for orbit
const ALL_SKILLS = [
  'Rust', 'Go', 'TypeScript', 'Java', 'JavaScript', 'C',
  'NodeJS', 'Express', 'React', 'MongoDB', 'PostgreSQL', 'MySQL',
  'Docker', 'GCP', 'Git', 'Flutter', 'Firebase', 'FastAPI',
]

export default function Arsenal() {
  const containerRef = useRef(null)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const animFrameRef = useRef(null)
  const angleRef = useRef(0)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Animate orbit (desktop only)
  const animate = useCallback(() => {
    if (isMobile || !containerRef.current) return

    angleRef.current += 0.002
    const pills = containerRef.current.querySelectorAll('.skill-pill')
    const containerSize = containerRef.current.offsetWidth
    const centerX = containerSize / 2
    const centerY = containerSize / 2

    pills.forEach((pill, i) => {
      const total = ALL_SKILLS.length
      const phi = Math.acos(-1 + (2 * i) / total)
      const theta = Math.sqrt(total * Math.PI) * phi + angleRef.current

      const radius = containerSize * 0.38
      const x = centerX + radius * Math.cos(theta) * Math.sin(phi)
      const y = centerY + radius * Math.sin(theta) * Math.sin(phi)
      const z = radius * Math.cos(phi)

      const normalizedZ = (z + radius) / (2 * radius)
      const scale = 0.7 + normalizedZ * 0.5
      const opacity = 0.4 + normalizedZ * 0.6

      pill.style.left = `${x}px`
      pill.style.top = `${y}px`
      pill.style.transform = `translate(-50%, -50%) scale(${scale})`
      pill.style.opacity = opacity
      pill.style.zIndex = Math.round(normalizedZ * 10)
    })

    animFrameRef.current = requestAnimationFrame(animate)
  }, [isMobile])

  useEffect(() => {
    if (isVisible && !isMobile) {
      animate()
    }
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [isVisible, isMobile, animate])

  return (
    <section
      className={`section arsenal-section ${isVisible ? 'visible' : ''}`}
      id="arsenal"
      ref={sectionRef}
    >
      <span className="section-label">Arsenal</span>
      <h2 className={`arsenal-heading reveal ${isVisible ? 'visible' : ''}`}>
        My <em>Skills</em>
      </h2>
      <p className={`arsenal-subtitle reveal ${isVisible ? 'visible' : ''}`}>
        Technologies and tools I work with to bring ideas to life
      </p>

      <div className="arsenal-layout">
        {/* ── Left: Categorized Skills Grid ── */}
        <div className="arsenal-categories">
          {SKILL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.name}
              className={`arsenal-cat-card reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="arsenal-cat-header">
                <span className="arsenal-cat-icon">{cat.icon}</span>
                <h3>{cat.name}</h3>
              </div>
              <div className="arsenal-cat-pills">
                {cat.skills.map((skill) => (
                  <span key={skill} className="arsenal-cat-pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Right: 3D Orbit (desktop only) ── */}
        {!isMobile && (
          <div
            className={`skills-orbit-container reveal ${isVisible ? 'visible' : ''}`}
            ref={containerRef}
          >
            <div className="skills-core" aria-hidden="true" />
            <div className="skills-core-label">Tech<br />Stack</div>
            {ALL_SKILLS.map((skill) => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
