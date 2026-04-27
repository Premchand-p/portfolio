'use client'

import { Linkedin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-normal">
              Prem <em>Chand</em>
            </p>
            <p className="text-white/40 text-xs uppercase tracking-[0.15em] mt-1">Senior AEM Developer</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:ppcr9999@gmail.com"
              className="p-2.5 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/40 hover:text-white"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:+19453459999"
              className="p-2.5 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/40 hover:text-white"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/prem-chand-pasham-8a5996b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all text-white/40 hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/8 text-center">
          <p className="text-xs text-white/25 uppercase tracking-[0.1em]">
            &copy; 2026 Prem Chand. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
