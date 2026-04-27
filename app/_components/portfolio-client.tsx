'use client'

import { useState, useEffect } from 'react'
import Header from './header'
import HeroSection from './hero-section'
import AboutSection from './about-section'
import ExperienceSection from './experience-section'
import SkillsSection from './skills-section'
import AchievementsSection from './achievements-section'
import EducationSection from './education-section'
import ContactSection from './contact-section'
import Footer from './footer'

export default function PortfolioClient() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
