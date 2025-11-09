'use client'

import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user prefers reduced motion or has custom cursor disabled
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasCustomCursorDisabled = document.body.classList.contains('no-custom-cursor')

    if (prefersReducedMotion || hasCustomCursorDisabled) {
      return
    }

    let mouseX = 0
    let mouseY = 0
    let outlineX = 0
    let outlineY = 0

    const updatePosition = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setPosition({ x: mouseX, y: mouseY })
      setIsVisible(true)
    }

    const updateCursor = () => {
      // Smooth follow animation
      const speed = 0.15
      outlineX += (mouseX - outlineX) * speed
      outlineY += (mouseY - outlineY) * speed

      const outline = document.querySelector('.cursor-outline') as HTMLElement
      if (outline) {
        outline.style.transform = `translate(${outlineX - 20}px, ${outlineY - 20}px)`
      }

      requestAnimationFrame(updateCursor)
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)

    const handleInteractiveEnter = () => {
      setIsPointer(true)
    }

    const handleInteractiveLeave = () => {
      setIsPointer(false)
    }

    // Add event listeners
    window.addEventListener('mousemove', updatePosition)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)

    // Start animation loop
    requestAnimationFrame(updateCursor)

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select')
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleInteractiveEnter)
      el.addEventListener('mouseleave', handleInteractiveLeave)
    })

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleInteractiveEnter)
        el.removeEventListener('mouseleave', handleInteractiveLeave)
      })
    }
  }, [])

  // Don't render on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null
  }

  return (
    <>
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          .cursor-dot,
          .cursor-outline {
            display: none !important;
          }
        }
      `}</style>
      
      <div
        className="cursor-dot"
        style={{
          left: 0,
          top: 0,
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
          opacity: isVisible ? 1 : 0,
        }}
      />
      <div
        className={`cursor-outline ${isPointer ? 'scale-150 border-accent-gold' : ''}`}
        style={{
          left: 0,
          top: 0,
          opacity: isVisible ? 1 : 0,
          transition: 'width 0.3s ease, height 0.3s ease, border-color 0.3s ease',
        }}
      />
    </>
  )
}
