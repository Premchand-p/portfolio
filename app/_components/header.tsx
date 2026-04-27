'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download, ArrowUp } from 'lucide-react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navItems.map(item => item.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#f8f5f0]/90 backdrop-blur-md shadow-sm border-b border-[#e8e2d9]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16 relative">
            {/* Mobile menu button */}
            <button
              className="md:hidden absolute left-0 p-2 rounded-lg text-charcoal/60 hover:text-charcoal transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Centered nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems?.map?.((item: any) => (
                <a
                  key={item?.href ?? ''}
                  href={item?.href ?? '#'}
                  className={`relative px-4 py-2 text-[13px] font-medium uppercase tracking-[0.15em] transition-colors ${
                    activeSection === (item?.href ?? '').replace('#', '')
                      ? 'text-charcoal'
                      : 'text-warmgray hover:text-charcoal'
                  }`}
                >
                  {item?.label ?? ''}
                  {activeSection === (item?.href ?? '').replace('#', '') && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-charcoal"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              )) ?? []}
              <a
                href="/Prem_Chand_Resume.pdf"
                download
                className="ml-6 inline-flex items-center gap-2 px-5 py-2 text-[13px] font-medium uppercase tracking-[0.15em] text-charcoal border border-charcoal rounded-none hover:bg-charcoal hover:text-[#f8f5f0] transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </a>
            </nav>

            {/* Mobile resume button */}
            <a
              href="/Prem_Chand_Resume.pdf"
              download
              className="md:hidden absolute right-0 p-2 rounded-lg text-charcoal/60 hover:text-charcoal transition-colors"
              aria-label="Download Resume"
            >
              <Download className="w-5 h-5" />
            </a>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#f8f5f0]/98 backdrop-blur-md border-b border-[#e8e2d9]"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems?.map?.((item: any) => (
                  <a
                    key={item?.href ?? ''}
                    href={item?.href ?? '#'}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2.5 text-sm font-medium uppercase tracking-wider transition-colors ${
                      activeSection === (item?.href ?? '').replace('#', '')
                        ? 'text-charcoal'
                        : 'text-warmgray hover:text-charcoal'
                    }`}
                  >
                    {item?.label ?? ''}
                  </a>
                )) ?? []}
                <a
                  href="/Prem_Chand_Resume.pdf"
                  download
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium uppercase tracking-wider text-charcoal border border-charcoal mt-2"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Scroll to top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-50 p-3 bg-charcoal text-[#f8f5f0] rounded-full shadow-lg hover:bg-charcoal/80 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
