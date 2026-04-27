'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Award } from 'lucide-react'

export default function EducationSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="education" className="py-24 sm:py-32 bg-[#f8f5f0]">
      <div ref={ref} className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-xs font-medium text-warmgray uppercase tracking-[0.2em]">Credentials</span>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal mt-3">
            Education & <em>Certifications</em>
          </h2>
          <div className="w-12 h-[1px] bg-charcoal/20 mt-5" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white p-8 border border-charcoal/5 hover:border-charcoal/15 transition-all"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-5 h-5 text-warmgray/50" />
              <h3 className="font-display text-xl font-normal text-charcoal">Education</h3>
            </div>

            <div>
              <h4 className="font-medium text-lg text-charcoal">Bachelor of Technology</h4>
              <p className="text-sm text-warmgray mt-1">Computer Science Engineering</p>
              <div className="w-8 h-[1px] bg-charcoal/10 my-3" />
              <p className="text-sm text-warmgray/70">Jawaharlal Nehru Technological University, India</p>
              <p className="text-xs text-warmgray/50 mt-1">May 2015</p>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white p-8 border border-charcoal/5 hover:border-charcoal/15 transition-all"
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-5 h-5 text-warmgray/50" />
              <h3 className="font-display text-xl font-normal text-charcoal">Adobe Certifications</h3>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-charcoal flex items-center justify-center">
                  <span className="text-[#f8f5f0] font-bold text-[10px] tracking-wider">ACE</span>
                </div>
                <div>
                  <h4 className="font-medium text-charcoal">AEM Sites Business Practitioner</h4>
                  <p className="text-xs text-warmgray mt-0.5">Adobe Certified Expert • 2026</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-charcoal flex items-center justify-center">
                  <span className="text-[#f8f5f0] font-bold text-[10px] tracking-wider">ACE</span>
                </div>
                <div>
                  <h4 className="font-medium text-charcoal">AEM Sites Developer</h4>
                  <p className="text-xs text-warmgray mt-0.5">Adobe Certified Expert • 2026</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
