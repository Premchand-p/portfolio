'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white">
      <div ref={ref} className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-medium text-warmgray uppercase tracking-[0.2em]">Connect</span>
          <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal mt-3">
            Get in <em>Touch</em>
          </h2>
          <p className="text-warmgray text-sm mt-3">Interested in working together? Reach out through any of these channels.</p>
          <div className="w-12 h-[1px] bg-charcoal/20 mt-5 mx-auto" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              icon: Mail,
              label: 'Email',
              value: 'ppcr9999@gmail.com',
              href: 'mailto:ppcr9999@gmail.com',
            },
            {
              icon: Phone,
              label: 'Phone',
              value: '(945) 345-9999',
              href: 'tel:+19453459999',
            },
            {
              icon: Linkedin,
              label: 'LinkedIn',
              value: 'View Profile',
              href: 'https://www.linkedin.com/in/prem-chand-pasham-8a5996b3/',
            },
            {
              icon: MapPin,
              label: 'Location',
              value: 'United States',
              href: null,
            },
          ]?.map?.((contact: any, i: number) => {
            const Icon = contact?.icon
            const isLink = !!contact?.href
            const Wrapper = isLink ? 'a' : 'div'
            const linkProps = isLink ? { href: contact?.href ?? '#', target: contact?.label === 'LinkedIn' ? '_blank' : undefined, rel: contact?.label === 'LinkedIn' ? 'noopener noreferrer' : undefined } : {}

            return (
              <motion.div
                key={i}
                variants={cardVariants}
              >
                <Wrapper
                  {...linkProps}
                  className={`block text-center p-6 border border-charcoal/5 hover:border-charcoal/15 transition-all group ${
                    isLink ? 'cursor-pointer' : ''
                  }`}
                >
                  {Icon && (
                    <Icon className="w-5 h-5 text-warmgray/40 mx-auto mb-3 group-hover:text-charcoal transition-colors" />
                  )}
                  <p className="text-xs text-warmgray/60 mb-1 uppercase tracking-[0.1em]">{contact?.label ?? ''}</p>
                  <p className="text-sm font-medium text-charcoal group-hover:text-charcoal/70 transition-colors">{contact?.value ?? ''}</p>
                </Wrapper>
              </motion.div>
            )
          }) ?? []}
        </motion.div>
      </div>
    </section>
  )
}
