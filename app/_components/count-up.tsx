'use client'

import { useState, useEffect, useRef } from 'react'

interface CountUpProps {
  end: number
  duration?: number
}

export default function CountUp({ end = 0, duration = 2000 }: CountUpProps) {
  const [count, setCount] = useState(0)
  const startTime = useRef<number | null>(null)
  const animFrame = useRef<number | null>(null)

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        animFrame.current = requestAnimationFrame(animate)
      }
    }
    animFrame.current = requestAnimationFrame(animate)
    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current)
    }
  }, [end, duration])

  return <>{count}</>
}
