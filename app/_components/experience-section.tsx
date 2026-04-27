'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Building2, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import { useState, useRef, useCallback } from 'react'

const experiences = [
  {
    company: 'AbbVie',
    role: 'Senior AEM Developer',
    period: 'Sep 2024 – Present',
    industry: 'Pharmaceutical',
    description: 'AEMaaCS — Cloud-native AEM development and enterprise site management',
    highlights: [
      'Developing and maintaining AEM as a Cloud Service (AEMaaCS) components, templates, and backend services using HTL, Sling Models, and OSGi for AbbVie\'s global pharmaceutical web platform.',
      'Configured and managed Cloud Manager CI/CD pipelines — full-stack and frontend pipelines — for automated build, test, and deployment across Dev, Stage, and Production environments.',
      'Set up and managed AEMaaCS user groups, permission structures, and role-based access controls aligned with enterprise security policies.',
      'Executed end-to-end site launches and deployments — coordinating with content, QA, and infrastructure teams for zero-downtime production releases.',
      'Implemented MSM (Multi-Site Manager) site structures — Live Copy, Blueprint configurations, and rollout policies for multi-brand and multi-region content governance.',
      'Identified and resolved a critical API deprecation production issue — diagnosed root cause, implemented backward-compatible fix, and coordinated hotfix deployment.',
    ],
    env: 'AEMaaCS, Java, HTL/Sightly, Sling Models, OSGi, Cloud Manager, GitHub, MSM, AEM Site Theme Builder, Dispatcher, IntelliJ IDE, Visual Studio Code',
  },
  {
    company: 'Centene Corporation',
    role: 'Senior AEM Developer',
    period: 'Jan 2022 – Sep 2024',
    industry: 'Healthcare',
    description: 'AEM 6.5 to AEMaaCS Migration — Enterprise cloud migration for healthcare member sites',
    highlights: [
      'Led end-to-end AEM 6.5 to AEMaaCS migration for enterprise healthcare member sites — executed BPA reports, remediated deprecated APIs, and resolved compatibility issues prior to cloud onboarding.',
      'Utilized AEM Modernizer tool suite — Component Modernizer, Dialog Converter, and Policy Importer — to automate conversion of legacy components and dialogs to AEMaaCS-compatible structures.',
      'Merged multiple legacy repositories into a single AEMaaCS-compatible repository using AEM Project Archetype 35.',
      'Executed Content Transfer Tool (CTT) migrations — performed extraction and ingestion cycles including delta migrations to minimize content downtime during go-live.',
      'Acted as onshore POC — primary liaison between the offshore development team and the client, facilitating daily standups, sprint planning, and business requirement meetings.',
    ],
    env: 'AEM 6.5, AEMaaCS, Java, HTL/Sightly, Sling Models, OSGi, Cloud Manager, CTT, BPA, AEM Modernizer, Dispatcher Converter, Archetype 35, Maven, GitHub, IntelliJ IDE',
  },
  {
    company: 'Bose Corporation',
    role: 'Senior AEM Developer',
    period: 'May 2021 – Jan 2022',
    industry: 'Consumer Electronics',
    description: 'AEM 6.5 — Full-stack AEM development for global e-commerce and brand sites',
    highlights: [
      'Developed complex AEM components and templates using HTL, Sling Models, and OSGi services for global product and e-commerce pages.',
      'Implemented Content Fragments to replace ACS Commons generic list dropdowns — enabling structured, reusable content for dynamic dropdown population across components.',
      'Worked on AEM Assets — DAM folder structures, metadata schemas, asset workflows, and rendition management for global product imagery.',
      'Implemented MSM (Multi-Site Manager) with Live Copy and Blueprint configurations for multi-region and multi-language site hierarchy.',
      'Worked on AEM Modernizer tool usage for component and dialog modernization as part of ongoing platform upgrade preparation.',
    ],
    env: 'AEM 6.5, Java, HTL/Sightly, Sling Models, OSGi, AEM Assets, MSM, Content Fragments, AEM Modernizer, Dispatcher, Maven, GitHub, IntelliJ IDE',
  },
  {
    company: 'NatWest Group',
    role: 'Senior AEM Developer',
    period: 'Feb 2019 – May 2021',
    industry: 'Banking & Financial Services',
    description: 'AEM 6.1 to 6.5 Upgrade — Migration and full-stack development across multiple bank sites',
    highlights: [
      'Migration Phase: Ran Pattern Detector to analyze deprecated API usage and generate migration reports; created high-level estimates, migration roadmap, and effort breakdown.',
      'Executed repository restructuring — separated ui.apps and ui.content packages per AEM 6.5 guidelines; guided Classic UI to Touch UI component conversions across multiple bank sites.',
      'Performed Groovy script-based content migration — bulk node updates, property transformations, and content restructuring across the JCR repository.',
      'Regular Development Phase: Developed various complex AEM components using HTL, Sling Models, and OSGi services; worked on Sling Servlets and dialog listeners.',
      'Worked on AEM Campaign integration — custom campaign templates, components, approval workflows; configured campaign-specific ACLs for authors and authorizers.',
      'Implemented AEM Forms — dropdown fields, input fields, radio options, file upload, and CAPTCHA with microservices integration for server-side validation.',
    ],
    env: 'AEM 6.1, AEM 6.5, Java, Classic UI, Touch UI, HTL/Sightly, Sling Models, OSGi, AEM Forms, AEM Campaign, AEM Search & Promote, MSM, i18n, Groovy, Maven, GitHub, Eclipse IDE',
  },
  {
    company: 'KIA Motors USA',
    role: 'Senior AEM Developer',
    period: 'Jun 2018 – Jan 2019',
    industry: 'Automotive',
    description: 'AEM 6.4 — Website redesign with Vue JS integration',
    highlights: [
      'Worked on creating editable templates and implementing the Style System in AEM 6.4 for flexible component styling by authors.',
      'Delivered the first AEM project integrated with Vue JS — provided optimal solutions for complex requirements under tight deadlines.',
      'Engineered vehicle spec comparison component with backend REST API integration to dynamically fetch and render vehicle specification data.',
      'Implemented AEM Campaign for vehicle launch email automation with ContextHub persona targeting; configured MSM custom rollout configurations.',
    ],
    env: 'AEM 6.4, Java, HTL/Sightly, Sling Models, OSGi, AEM Campaign, AEM Forms, REST APIs, MSM, ContextHub, Vue JS, Netcentric ACL Tool, Dispatcher, Maven, GitHub, IntelliJ IDE',
  },
  {
    company: 'Biogen',
    role: 'AEM Developer',
    period: 'Mar 2017 – Jun 2018',
    industry: 'Biotechnology',
    description: 'AEM 6.4 — Component development for brand and subsidiary websites',
    highlights: [
      'Involved in creation of customized AEM components and templates; worked on Touch UI dialogs and dialog listeners.',
      'Implemented OSGi workflows, schedulers, Sling Servlets, and OSGi services for business logic and content automation.',
      'Created a Sling Servlet for user-related components — sign-in, register, and forgot password — with backend integration.',
      'Showcased sprint-wise completed work via demos to the client; actively involved in sprint planning and effort estimation following Agile methodology.',
    ],
    env: 'AEM 6.4, Java, Classic UI, Touch UI, HTL/Sightly, Sling Models, OSGi, MSM, Workflow Engine, Schedulers, Maven, GitHub, IntelliJ IDE',
  },
  {
    company: 'American Cancer Society',
    role: 'AEM Developer',
    period: 'Nov 2015 – Mar 2017',
    industry: 'Non-Profit',
    description: 'AEM 6.1 to 6.3 Upgrade — Component development and platform upgrade',
    highlights: [
      'Migrated AEM from version 6.1 to AEM 6.3 — deprecated API remediation, Oak index migration, and regression validation across all site components.',
      'Created custom DAM metadata schemas in AEM 6.3 for structured asset classification and campaign-specific metadata tagging.',
      'Implemented Content Syndication for RSS Feed using custom Sling Servlets and JCR query-based content aggregation.',
      'Configured LDAP synchronization for QA environment user provisioning and role-based access control validation post-upgrade.',
    ],
    env: 'AEM 6.1, AEM 6.3, Java, Classic UI, Touch UI, HTL/Sightly, OSGi, Sling Servlets, Dispatcher, LDAP, Maven, Jenkins, GitHub, Eclipse IDE',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function ExperienceSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [expanded, setExpanded] = useState<number | null>(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  const handleToggle = useCallback((i: number) => {
    const isOpening = expanded !== i
    setExpanded(expanded === i ? null : i)
    if (isOpening) {
      setTimeout(() => {
        cardRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 50)
    }
  }, [expanded])

  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#f8f5f0]">
      <div ref={ref} className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-medium text-warmgray uppercase tracking-[0.2em]">Career</span>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal mt-3">
            Professional <em>Experience</em>
          </h2>
          <p className="text-warmgray text-sm mt-3">A track record of delivering enterprise AEM solutions across diverse industries</p>
          <div className="w-12 h-[1px] bg-charcoal/20 mt-5" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-4"
        >
          {experiences?.map?.((exp: any, i: number) => (
            <motion.div
              key={i}
              variants={cardVariants}
              ref={(el: HTMLDivElement | null) => { cardRefs.current[i] = el }}
            >
              <div
                className={`border transition-all cursor-pointer ${
                  expanded === i
                    ? 'border-charcoal/20 bg-white'
                    : 'border-transparent bg-white/60 hover:bg-white hover:border-charcoal/10'
                }`}
                onClick={() => handleToggle(i)}
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-display text-2xl font-normal text-charcoal">{exp?.company ?? ''}</h3>
                      <p className="text-sm text-warmgray font-medium mt-0.5">{exp?.role ?? ''}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-warmgray">
                        <Calendar className="w-3 h-3" />
                        {exp?.period ?? ''}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-warmgray/70">
                        <Building2 className="w-3 h-3" />
                        {exp?.industry ?? ''}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-warmgray/80 italic">{exp?.description ?? ''}</p>

                  {expanded === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    >
                      <div className="w-full h-[1px] bg-charcoal/8 my-5" />
                      <ul className="space-y-3 mb-5">
                        {exp?.highlights?.map?.((h: string, j: number) => (
                          <motion.li
                            key={j}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.04 }}
                            className="flex items-start gap-3 text-sm text-charcoal/75 leading-relaxed"
                          >
                            <span className="w-1 h-1 rounded-full bg-charcoal/30 mt-2.5 flex-shrink-0" />
                            {h ?? ''}
                          </motion.li>
                        )) ?? []}
                      </ul>
                      <div className="pt-4 border-t border-charcoal/5">
                        <p className="text-xs text-warmgray/60">
                          <span className="font-medium text-warmgray">Environment:</span> {exp?.env ?? ''}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  <div className="flex justify-center mt-3">
                    {expanded === i ? (
                      <ChevronUp className="w-4 h-4 text-warmgray/40" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-warmgray/30" />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )) ?? []}
        </motion.div>
      </div>
    </section>
  )
}
