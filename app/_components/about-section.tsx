'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Award, Cloud, Code2 } from 'lucide-react'
import CountUp from './count-up'

const stats = [
  { icon: Briefcase, value: 10, suffix: '+', label: 'Years Experience' },
  { icon: Code2, value: 7, suffix: '+', label: 'Enterprise Clients' },
  { icon: Cloud, value: 3, suffix: '+', label: 'Cloud Migrations' },
  { icon: Award, value: 2, suffix: '', label: 'Adobe Certifications' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div ref={ref} className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="mb-14">
            <span className="text-xs font-medium text-warmgray uppercase tracking-[0.2em]">About</span>
            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal mt-3 mb-1">
              Professional <em>Summary</em>
            </h2>
            <div className="w-12 h-[1px] bg-charcoal/20 mt-5" />
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3 space-y-6">
              <motion.p variants={itemVariants} className="text-lg text-charcoal/80 leading-[1.8]">
                Results-driven <strong className="text-charcoal">Senior AEM Developer</strong> with 10+ years of experience architecting and delivering enterprise-grade web solutions on Adobe Experience Manager across CQ5.6.1, AEM 6.0–6.5, and AEM as a Cloud Service (AEMaaCS).
              </motion.p>
              <motion.p variants={itemVariants} className="text-base text-warmgray leading-[1.8]">
                Deep expertise in HTL (Sightly), Sling Models, OSGi services/components, Apache Sling, JCR/Oak APIs, Sling Servlets, and scheduled jobs for complex backend integration patterns. Proficient in AEM Sites, Assets, Forms, Campaign, Content Fragments, and Experience Fragments for modern content delivery across enterprise platforms.
              </motion.p>
              <motion.p variants={itemVariants} className="text-base text-warmgray leading-[1.8]">
                Proven expertise in AEM cloud migrations — AEM 6.4/6.5 to AEMaaCS — using Content Transfer Tool (CTT), Best Practice Analyzer (BPA), AEM Modernizer tools, Repository Modernizer, Dispatcher Converter, and mutable/immutable package refactoring.
              </motion.p>
            </div>

            <motion.div
              variants={containerVariants}
              className="lg:col-span-2 grid grid-cols-2 gap-6"
            >
              {stats?.map?.((stat: any, i: number) => {
                const Icon = stat?.icon
                return (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="text-center group"
                  >
                    {Icon && (
                      <Icon className="w-5 h-5 text-warmgray/50 mx-auto mb-3 group-hover:text-charcoal transition-colors" />
                    )}
                    <div className="font-display text-4xl font-normal text-charcoal">
                      {inView ? <CountUp end={stat?.value ?? 0} duration={2000} /> : '0'}{stat?.suffix ?? ''}
                    </div>
                    <div className="text-xs text-warmgray mt-1 uppercase tracking-[0.1em]">{stat?.label ?? ''}</div>
                  </motion.div>
                )
              }) ?? []}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
