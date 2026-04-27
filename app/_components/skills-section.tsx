'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Server, Layout, Cloud, Wrench, Code2, Database, GitBranch, Settings, Layers } from 'lucide-react'

const skillCategories = [
  {
    title: 'AEM Versions',
    icon: Server,
    skills: ['CQ5.6.1', 'AEM 6.0', 'AEM 6.1', 'AEM 6.2', 'AEM 6.3', 'AEM 6.4', 'AEM 6.5', 'AEMaaCS'],
  },
  {
    title: 'AEM Core',
    icon: Code2,
    skills: ['HTL/Sightly', 'Sling Models', 'OSGi Services & Components', 'Sling Servlets', 'JCR/Oak APIs', 'Workflow Engine', 'Schedulers', 'Event Listeners', 'Dialog Listeners'],
  },
  {
    title: 'AEM Features',
    icon: Layout,
    skills: ['AEM Sites', 'AEM Assets', 'AEM Forms', 'AEM Campaign', 'Content Fragments', 'Experience Fragments', 'MSM/Live Copy', 'ContextHub', 'i18n', 'AEM Search & Promote'],
  },
  {
    title: 'Cloud & Migration',
    icon: Cloud,
    skills: ['AEMaaCS', 'Cloud Manager', 'CTT (Content Transfer Tool)', 'BPA (Best Practice Analyzer)', 'AEM Modernizer', 'Repository Modernizer', 'Dispatcher Converter', 'Archetype 35'],
  },
  {
    title: 'AEM Frontend',
    icon: Layers,
    skills: ['AEM Site Theme Builder', 'CSS Custom Properties', 'Brand Token Systems', 'Frontend Pipeline', 'Client Libraries'],
  },
  {
    title: 'AEM Dispatcher',
    icon: Settings,
    skills: ['vhost files', 'farm files', 'filter rules', 'rewrite rules', 'multi-site/multi-domain config'],
  },
  {
    title: 'Languages & Frameworks',
    icon: Database,
    skills: ['Java', 'HTL', 'JavaScript', 'Vue JS', 'CSS', 'HTML5', 'Apache Sling', 'JCR', 'OSGi', 'REST APIs'],
  },
  {
    title: 'Dev Tools & Methodologies',
    icon: GitBranch,
    skills: ['IntelliJ IDE', 'Visual Studio Code', 'Eclipse IDE', 'Maven', 'Git', 'GitHub', 'Jenkins', 'Cloud Manager', 'CRXDE Lite', 'Agile/Scrum'],
  },
  {
    title: 'Adobe Integrations',
    icon: Wrench,
    skills: ['Adobe Analytics', 'Adobe Target', 'Adobe Campaign', 'AEM Forms with Microservices'],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function SkillsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="skills" className="py-24 sm:py-32 bg-white">
      <div ref={ref} className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-medium text-warmgray uppercase tracking-[0.2em]">Expertise</span>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal mt-3">
            Technical <em>Skills</em>
          </h2>
          <p className="text-warmgray text-sm mt-3">Comprehensive expertise across the Adobe Experience Manager ecosystem</p>
          <div className="w-12 h-[1px] bg-charcoal/20 mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories?.map?.((cat: any, i: number) => {
            const Icon = cat?.icon
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group p-6 border border-transparent hover:border-charcoal/10 bg-[#f8f5f0]/50 hover:bg-[#f8f5f0] transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  {Icon && (
                    <Icon className="w-4 h-4 text-warmgray/50 group-hover:text-charcoal transition-colors" />
                  )}
                  <h3 className="font-display text-lg font-normal text-charcoal">{cat?.title ?? ''}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat?.skills?.map?.((skill: string, j: number) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 text-xs text-warmgray bg-white border border-charcoal/5 hover:border-charcoal/20 hover:text-charcoal transition-all cursor-default"
                    >
                      {skill ?? ''}
                    </span>
                  )) ?? []}
                </div>
              </motion.div>
            )
          }) ?? []}
        </motion.div>
      </div>
    </section>
  )
}
