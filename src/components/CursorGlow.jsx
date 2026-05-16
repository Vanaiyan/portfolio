import { useEffect, useRef, useState } from 'react'

export default function CursorGlow() {
  const dotRef = useRef(null)
  const haloRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const animRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile) return

    // Hide default cursor
    document.body.style.cursor = 'none'

    const handleMouseMove = (e) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (haloRef.current) haloRef.current.style.opacity = '0'
    }

    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1'
      if (haloRef.current) haloRef.current.style.opacity = '1'
    }

    // Detect hoverable elements
    const handleMouseOver = (e) => {
      const el = e.target.closest('a, button, [role="button"], input, textarea, [tabindex]')
      setIsHovering(!!el)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseover', handleMouseOver)

    // Lerp animation loop
    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      pos.current.x = lerp(pos.current.x, target.current.x, 0.12)
      pos.current.y = lerp(pos.current.y, target.current.y, 0.12)

      if (dotRef.current) {
        // Dot follows mouse instantly
        dotRef.current.style.left = target.current.x + 'px'
        dotRef.current.style.top = target.current.y + 'px'
      }

      if (haloRef.current) {
        // Halo follows with lerp lag
        haloRef.current.style.left = pos.current.x + 'px'
        haloRef.current.style.top = pos.current.y + 'px'
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseover', handleMouseOver)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [isMobile])

  if (isMobile) return null

  return (
    <>
      {/* Small white dot — follows instantly */}
      <div
        ref={dotRef}
        className={`cursor-dot ${isHovering ? 'cursor-dot--hover' : ''}`}
        aria-hidden="true"
      />
      {/* Larger red halo — follows with lag */}
      <div
        ref={haloRef}
        className={`cursor-halo ${isHovering ? 'cursor-halo--hover' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}
