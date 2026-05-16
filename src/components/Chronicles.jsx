import { useEffect, useRef, useState } from 'react'

const EXPERIENCES = [
  {
    date: 'Aug 2025 — Present',
    role: 'Associate Software Engineer',
    company: '@ iVedha Inc',
    type: 'Full-time',
    bullets: [
      'Owning and maintaining backend services written in Rust, Go, and TypeScript within an enterprise microservices platform.',
      'Leading the implementation and optimization of critical backend APIs with a focus on performance, reliability, and secure service communication.',
      'Improving system reliability by debugging complex issues in Docker-based deployments and inter-service orchestration.',
      'Enhancing data access layers by optimizing PostgreSQL queries and schema designs to support high-throughput workflows.',
      'Working closely with DevOps, CloudOps, and SRE teams to strengthen observability, automation, and platform stability.',
    ],
    tech: ['Rust', 'Go', 'TypeScript', 'PostgreSQL', 'Docker', 'Microservices'],
  },
  {
    date: 'Feb 2025 — Jul 2025',
    role: 'Software Engineering Intern',
    company: '@ iVedha Inc',
    type: 'Internship',
    bullets: [
      'Contributed to PlatformNEX, an AI-powered internal developer platform supporting DevOps, SecOps, CloudOps, FinOps, and SRE teams.',
      'Implemented backend features and supporting APIs using Rust, Go, and TypeScript.',
      'Assisted in designing and validating PostgreSQL database schemas and queries for platform services.',
      'Supported integrations with enterprise tools including GitHub, Bitbucket, SonarQube, PagerDuty, Dynatrace, Robo Test, and GCP.',
      'Gained hands-on exposure to Docker-based microservices, CI/CD pipelines, and Agile development workflows.',
    ],
    tech: ['PlatformNEX', 'Rust', 'Go', 'TypeScript', 'PostgreSQL', 'Docker', 'GCP'],
  },
]

export default function Chronicles() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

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

  const handleMouseMove = (e, cardEl) => {
    if (!cardEl || window.innerWidth <= 768) return
    const rect = cardEl.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    cardEl.style.transform = `
      perspective(800px)
      rotateY(${x * 10}deg) 
      rotateX(${-y * 6}deg)
      translateZ(15px)
    `
  }

  const handleMouseLeave = (cardEl) => {
    if (!cardEl) return
    cardEl.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)'
  }

  return (
    <section
      className={`section ${isVisible ? 'visible' : ''}`}
      id="chronicles"
      ref={sectionRef}
    >
      <span className="section-label">Chronicles</span>

      <div className="chronicles-section">
        <div className="timeline">
          {EXPERIENCES.map((exp, i) => (
            <div
              key={i}
              className={`timeline-item reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.2}s` }}
            >
              <div className="timeline-dot" aria-hidden="true" />
              <div
                className="timeline-card"
                onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
                onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              >
                <div className="timeline-header">
                  <div className="timeline-date">{exp.date}</div>
                  <span className="timeline-type">{exp.type}</span>
                </div>
                <h3 className="timeline-role">{exp.role}</h3>
                <div className="timeline-company">{exp.company}</div>
                <ul className="timeline-bullets">
                  {exp.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
                <div className="timeline-tech">
                  {exp.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
