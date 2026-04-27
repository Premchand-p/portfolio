'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useMemo } from 'react'
import { MapPin, Mail, Phone, Linkedin, Download, Award } from 'lucide-react'

function TypingText({ texts, className }: { texts: string[], className?: string }) {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[index]
    const speed = isDeleting ? 40 : 80

    if (!isDeleting && displayed === current) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setIndex((prev) => (prev + 1) % texts.length)
      return
    }

    const timeout = setTimeout(() => {
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1))
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, index, texts])

  return (
    <span className={className}>
      {displayed}
      <span className="animate-blink text-warmgray">|</span>
    </span>
  )
}

export default function HeroSection() {
  const typingTexts = useMemo(() => [
    'AEMaaCS Expert',
    'Cloud Migration Specialist',
    'Adobe Certified Expert',
  ], [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-[#f8f5f0]"
    >
      {/* Subtle warm radial glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ede8df] rounded-full blur-[150px] opacity-60" />
      </div>

      <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Certification badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-10 border border-[#d4cdc3] rounded-full"
          >
            <Award className="w-3.5 h-3.5 text-warmgray" />
            <span className="text-xs font-medium text-warmgray uppercase tracking-[0.15em]">Adobe Certified Expert — AEM Sites Developer</span>
          </motion.div>

          {/* Name - large serif */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="font-display text-6xl sm:text-8xl lg:text-[120px] font-normal tracking-tight text-charcoal leading-[0.9] mb-6"
          >
            Prem <span className="italic">Chand</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-sm sm:text-base uppercase tracking-[0.3em] text-warmgray font-medium mb-4"
          >
            Senior AEM Developer
          </motion.p>

          {/* Typing text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-sm text-warmgray/70 mb-12 h-6 font-mono"
          >
            <TypingText texts={typingTexts} />
          </motion.div>

          {/* Thin divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="w-16 h-[1px] bg-charcoal/20 mx-auto mb-10 origin-center"
          />

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-12 text-[13px] text-warmgray"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> United States
            </span>
            <a href="mailto:ppcr9999@gmail.com" className="inline-flex items-center gap-2 hover:text-charcoal transition-colors">
              <Mail className="w-3.5 h-3.5" /> ppcr9999@gmail.com
            </a>
            <a href="tel:+19453459999" className="inline-flex items-center gap-2 hover:text-charcoal transition-colors">
              <Phone className="w-3.5 h-3.5" /> (945) 345-9999
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 pb-20"
          >
            <a
              href="/Prem_Chand_Resume.pdf"
              download
              className="inline-flex items-center gap-2.5 px-7 py-3 bg-charcoal text-[#f8f5f0] text-[13px] font-medium uppercase tracking-[0.15em] hover:bg-charcoal/85 transition-all"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a
              href="https://www.linkedin.com/in/prem-chand-pasham-8a5996b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 text-charcoal text-[13px] font-medium uppercase tracking-[0.15em] border border-charcoal hover:bg-charcoal hover:text-[#f8f5f0] transition-all"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-7 py-3 text-warmgray text-[13px] font-medium uppercase tracking-[0.15em] border border-warmgray/30 hover:border-charcoal hover:text-charcoal transition-all"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
