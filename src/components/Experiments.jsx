import { useEffect, useRef, useState } from 'react'

const PROJECTS = [
  {
    name: 'Multimodal Emotional Recognition',
    tagline: 'Final Year Research — Deep learning system classifying human emotions by fusing facial video with physiological signals (EEG + GSR) with explainability.',
    stack: ['Python', 'PyTorch', 'YOLOv8', 'ResNet50', 'BiLSTM', 'OpenCV', 'FastAPI'],
    role: 'Video Emotion Model · Multimodal Fusion · Graceful Degradation · API Pipeline Design',
    type: 'Research',
  },
  {
    name: 'Thrifting.LK',
    tagline: 'E-commerce platform for pre-owned items — web & mobile app promoting sustainable shopping in Sri Lanka.',
    stack: ['ExpressJS', 'React', 'MongoDB', 'Flutter', 'Firebase', 'MaterialUI'],
    role: 'Team Lead · Authentication & JWT · System Design · Backend Architecture',
    type: 'Project',
  },
  {
    name: 'Automatic Sandwich Maker',
    tagline: 'Hardware + Software innovation — a fully automated sandwich assembly machine controlled via Arduino firmware.',
    stack: ['C', 'Arduino Mega', 'Blender'],
    role: 'Mechanical Design · Firmware Engineering · 3D Simulation',
    type: 'Project',
  },
]

export default function Experiments() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [flippedCards, setFlippedCards] = useState({})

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

  const toggleFlip = (index) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return (
    <section
      className={`section ${isVisible ? 'visible' : ''}`}
      id="experiments"
      ref={sectionRef}
    >
      <span className="section-label">Experiments</span>

      <div className="experiments-section">
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className={`project-card-wrapper reveal ${isVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div
                className={`project-card ${flippedCards[i] ? 'flipped' : ''}`}
                onClick={() => toggleFlip(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleFlip(i)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${project.name} — click to see tech stack`}
              >
                {/* Front */}
                <div className="project-front">
                  <span className="project-type-badge">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.tagline}</p>
                  <span className="flip-hint">↻ Click to reveal</span>
                </div>

                {/* Back */}
                <div className="project-back">
                  <h4>// Tech Stack</h4>
                  <div className="project-stack">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <h4>// Role</h4>
                  <p className="project-role">{project.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
