'use client'

import { useMemo } from 'react'

export default function GlobalFloatingBg() {
  // Large floating orbs that drift across the entire page
  const orbs = useMemo(() => [
    { left: '5%', size: 500, color: 'rgba(234,179,8,0.07)', dur: '25s', delay: '0s', yStart: '5%', yEnd: '15%' },
    { left: '75%', size: 400, color: 'rgba(251,146,60,0.06)', dur: '30s', delay: '3s', yStart: '10%', yEnd: '25%' },
    { left: '35%', size: 550, color: 'rgba(234,179,8,0.05)', dur: '35s', delay: '6s', yStart: '20%', yEnd: '35%' },
    { left: '85%', size: 350, color: 'rgba(251,191,36,0.06)', dur: '28s', delay: '2s', yStart: '35%', yEnd: '50%' },
    { left: '15%', size: 450, color: 'rgba(245,158,11,0.05)', dur: '32s', delay: '5s', yStart: '45%', yEnd: '60%' },
    { left: '60%', size: 380, color: 'rgba(234,179,8,0.06)', dur: '27s', delay: '8s', yStart: '55%', yEnd: '70%' },
    { left: '25%', size: 420, color: 'rgba(251,146,60,0.05)', dur: '33s', delay: '1s', yStart: '65%', yEnd: '80%' },
    { left: '90%', size: 300, color: 'rgba(234,179,8,0.07)', dur: '26s', delay: '4s', yStart: '75%', yEnd: '90%' },
  ], [])

  // Particles that float upward across the full page height
  const particles = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${(i * 11 + 3) % 98}%`,
      delay: `${(i * 1.1) % 20}s`,
      duration: `${10 + (i % 8) * 3}s`,
      size: `${3 + (i % 5) * 2}px`,
      opacity: 0.3 + (i % 5) * 0.08,
    }))
  }, [])

  // Long horizontal streaks that sweep across
  const streaks = useMemo(() => {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i,
      top: `${5 + i * 10}%`,
      delay: `${i * 3}s`,
      duration: `${18 + i * 2}s`,
      width: `${100 + (i % 4) * 80}px`,
      opacity: 0.1 + (i % 3) * 0.04,
    }))
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {/* Floating orbs */}
      {orbs.map((orb, i) => (
        <div
          key={`orb-${i}`}
          className="absolute rounded-full"
          style={{
            left: orb.left,
            top: orb.yStart,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            animation: `global-orb-drift ${orb.dur} ease-in-out infinite`,
            animationDelay: orb.delay,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Rising particles across full viewport */}
      {particles.map((p) => (
        <div
          key={`gp-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: p.left,
            bottom: '-5%',
            width: p.size,
            height: p.size,
            background: `rgba(234, 179, 8, ${p.opacity})`,
            boxShadow: `0 0 8px rgba(234,179,8,${p.opacity * 0.5})`,
            animation: `global-particle-rise ${p.duration} linear infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Sweeping horizontal streaks */}
      {streaks.map((s) => (
        <div
          key={`gs-${s.id}`}
          className="absolute h-[1px] rounded-full"
          style={{
            top: s.top,
            width: s.width,
            background: `linear-gradient(90deg, transparent, rgba(234,179,8,${s.opacity}), transparent)`,
            animation: `streak ${s.duration} linear infinite`,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* Continuous dot grid across entire page */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(234,179,8,0.06) 1px, transparent 1px)',
          backgroundSize: '45px 45px',
        }}
      />
    </div>
  )
}
