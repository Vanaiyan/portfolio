import { useEffect, useRef } from 'react'

class Ember {
  constructor(canvas) {
    this.canvas = canvas
    this.reset()
    // Start at random y for initial spread
    this.y = Math.random() * canvas.height
  }

  reset() {
    this.x = Math.random() * this.canvas.width
    this.y = this.canvas.height + 10
    this.size = Math.random() * 2.5 + 0.5
    this.speedY = Math.random() * 1.2 + 0.3
    this.speedX = (Math.random() - 0.5) * 0.4
    this.opacity = Math.random() * 0.6 + 0.2
    this.fadeRate = Math.random() * 0.002 + 0.001
    this.wobbleSpeed = Math.random() * 0.02 + 0.01
    this.wobbleAmp = Math.random() * 30 + 10
    this.t = Math.random() * Math.PI * 2

    // Color: mix of warm reds and oranges
    const colors = [
      [173, 40, 49],   // #ad2831
      [128, 14, 19],   // #800e13
      [200, 60, 40],   // warm orange-red
      [220, 100, 50],  // ember orange
    ]
    this.color = colors[Math.floor(Math.random() * colors.length)]
  }

  update() {
    this.y -= this.speedY
    this.t += this.wobbleSpeed
    this.x += Math.sin(this.t) * 0.3 + this.speedX
    this.opacity -= this.fadeRate

    if (this.y < -10 || this.opacity <= 0) {
      this.reset()
    }
  }

  draw(ctx) {
    const [r, g, b] = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity})`
    ctx.fill()

    // Glow — skip on small sizes for perf
    if (this.size > 1.5) {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.15})`
      ctx.fill()
    }
  }
}

export default function ParticleField() {
  const canvasRef = useRef(null)
  const embersRef = useRef([])
  const animFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')

    // Reduce particle count on mobile for performance
    const isMobile = window.innerWidth <= 768
    const EMBER_COUNT = isMobile ? 35 : 100

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.scale(dpr, dpr)
    }

    resize()
    window.addEventListener('resize', resize)

    // Initialize embers
    embersRef.current = Array.from(
      { length: EMBER_COUNT },
      () => new Ember({ width: window.innerWidth, height: window.innerHeight })
    )

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const ember of embersRef.current) {
        ember.update()
        ember.draw(ctx)
      }

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  )
}
