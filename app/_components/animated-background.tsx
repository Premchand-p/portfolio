'use client'

import { useMemo } from 'react'

interface AnimatedBackgroundProps {
  variant?: 'light' | 'dark'
}

export default function AnimatedBackground({ variant = 'light' }: AnimatedBackgroundProps) {
  const isDark = variant === 'dark'

  // Larger, more visible floating orbs
  const orbs = useMemo(() => [
    { left: '10%', top: '15%', size: 350, color: isDark ? 'rgba(234,179,8,0.08)' : 'rgba(234,179,8,0.12)', delay: '0s', dur: '8s' },
    { left: '70%', top: '20%', size: 280, color: isDark ? 'rgba(251,146,60,0.06)' : 'rgba(251,146,60,0.10)', delay: '2s', dur: '10s' },
    { left: '40%', top: '60%', size: 400, color: isDark ? 'rgba(234,179,8,0.06)' : 'rgba(234,179,8,0.10)', delay: '4s', dur: '12s' },
    { left: '85%', top: '70%', size: 250, color: isDark ? 'rgba(251,191,36,0.05)' : 'rgba(251,191,36,0.08)', delay: '1s', dur: '9s' },
    { left: '25%', top: '80%', size: 300, color: isDark ? 'rgba(245,158,11,0.06)' : 'rgba(245,158,11,0.09)', delay: '3s', dur: '11s' },
  ], [isDark])

  // Rising particles - bigger and more visible
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${(i * 13 + 5) % 98}%`,
      delay: `${(i * 0.9) % 12}s`,
      duration: `${6 + (i % 5) * 2}s`,
      size: `${3 + (i % 4) * 2}px`,
      opacity: isDark ? (0.25 + (i % 4) * 0.1) : (0.35 + (i % 4) * 0.1),
    }))
  }, [isDark])

  // Horizontal floating lines
  const lines = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${15 + i * 15}%`,
      delay: `${i * 2}s`,
      duration: `${15 + i * 3}s`,
      width: `${80 + (i % 3) * 60}px`,
      opacity: isDark ? 0.08 : 0.12,
    }))
  }, [isDark])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Pulsing gradient orbs */}
      {orbs.map((orb, i) => (
        <div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: orb.left,
            top: orb.top,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            animation: `orb-float ${orb.dur} ease-in-out infinite`,
            animationDelay: orb.delay,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Rising particles */}
      {particles.map((p) => (
        <div
          key={`p-${p.id}`}
          className="particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            background: isDark
              ? `rgba(234, 179, 8, ${p.opacity})`
              : `rgba(217, 158, 0, ${p.opacity})`,
            boxShadow: isDark
              ? `0 0 6px rgba(234,179,8,${p.opacity * 0.5})`
              : `0 0 8px rgba(217,158,0,${p.opacity * 0.4})`,
          }}
        />
      ))}

      {/* Floating horizontal streaks */}
      {lines.map((line) => (
        <div
          key={`line-${line.id}`}
          className="absolute h-[1px] rounded-full"
          style={{
            top: line.top,
            width: line.width,
            background: isDark
              ? `linear-gradient(90deg, transparent, rgba(234,179,8,${line.opacity}), transparent)`
              : `linear-gradient(90deg, transparent, rgba(217,158,0,${line.opacity}), transparent)`,
            animation: `streak ${line.duration} linear infinite`,
            animationDelay: line.delay,
          }}
        />
      ))}

      {/* Grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle, rgba(234,179,8,0.06) 1px, transparent 1px)'
            : 'radial-gradient(circle, rgba(217,158,0,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}
