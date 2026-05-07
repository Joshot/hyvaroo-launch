'use client'
import { useEffect, useRef } from 'react'

export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return
      ref.current.style.left = e.clientX + 'px'
      ref.current.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-0 hidden dark:block"
      style={{
        width: 600,
        height: 600,
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(79,140,255,0.06) 0%, rgba(124,58,237,0.04) 40%, transparent 70%)',
        transition: 'left 0.15s ease, top 0.15s ease',
      }}
    />
  )
}
