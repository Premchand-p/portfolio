'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cloud, RefreshCw, Award, Zap } from 'lucide-react'

const achievements = [
  {
    icon: Cloud,
    title: 'End-to-End AEM Cloud Migration',
    description: 'Hands-on expertise leading enterprise AEM migrations from on-prem to AEMaaCS — using BPA, CTT, AEM Modernizer, Dispatcher Converter, and Archetype-based repository restructuring.',
  },
  {
    icon: Zap,
    title: 'AEMaaCS Cloud-Native Development',
    description: 'Extensive experience developing on AEM as a Cloud Service — Cloud Manager pipelines, user group setup, site launches, MSM configurations, Theme Builder, and Dispatcher setup in cloud environments.',
  },
  {
    icon: RefreshCw,
    title: 'Platform Modernization Leader',
    description: 'Proven track record of leading AEM version upgrades — Classic UI to Touch UI migration, component modernization, Groovy-based content migration, Pattern Detector analysis, and Adobe AMS collaboration.',
  },
  {
    icon: Award,
    title: 'Adobe Experience Manager Sites Developer Expert',
    description: 'Adobe Certified Expert in AEM Sites Development — validating deep platform expertise across development and delivery domains.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function AchievementsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="achievements" className="py-24 sm:py-32 bg-charcoal">
      <div ref={ref} className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-medium text-white/40 uppercase tracking-[0.2em]">Highlights</span>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-white mt-3">
            Key <em>Achievements</em>
          </h2>
          <div className="w-12 h-[1px] bg-white/20 mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 gap-6"
        >
          {achievements?.map?.((ach: any, i: number) => {
            const Icon = ach?.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group p-6 border border-white/8 hover:border-white/15 transition-all"
              >
                <div className="flex items-start gap-4">
                  {Icon && (
                    <Icon className="w-5 h-5 text-white/30 mt-0.5 flex-shrink-0 group-hover:text-white/60 transition-colors" />
                  )}
                  <div>
                    <h3 className="font-display text-lg font-normal text-white mb-2">
                      {ach?.title ?? ''}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">{ach?.description ?? ''}</p>
                  </div>
                </div>
              </motion.div>
            )
          }) ?? []}
        </motion.div>
      </div>
    </section>
  )
}
