'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiOutlineCalendar } from 'react-icons/hi2'
import dynamic from 'next/dynamic'
import { WHATSAPP_URL } from '../../lib/seo/config'

// ─── LAZY LOAD MODAL ──────────────────────────────────────────────────────────
// Move DemoPopModal to lazy loading to prevent hydration issues
const DemoPopModal = dynamic(
  () => import('../../views/demo/DemoPopModal'),
  { 
    ssr: false,
    loading: () => null
  }
)

// ─── CONFIGURATION ────────────────────────────────────────────────────────────
const WHATSAPP_LINK = WHATSAPP_URL

// ─── TRUST BADGES ────────────────────────────────────────────────────────────
const trustBadges = [
  { text: 'Free Demo', icon: '✓' },
  { text: '24/7 Support', icon: '✓' },
  { text: 'No Commitment', icon: '✓' },
]

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Handle hydration
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const handleOpenModal = useCallback(() => setIsModalOpen(true), [])
  const handleCloseModal = useCallback(() => setIsModalOpen(false), [])

  return (
    <>
      {/* Modal Component - Only rendered after hydration */}
      {isHydrated && (
        <DemoPopModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal} 
        />
      )}

      {/* Page Wrapper: BG #F8F9FC */}
      <section 
        className="w-full py-12 md:py-16 px-6 bg-[#F8F9FC]"
        aria-labelledby="cta-heading"
        suppressHydrationWarning
      >
        {/* Max Width Container */}
        <div className="w-full max-w-7xl mx-auto">
          
          {/* Main Card - Compact Modern Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-3xl bg-[#1E4E6D] py-10 px-6 md:py-12 md:px-12 shadow-[0_24px_60px_-20px_rgba(30,78,109,0.4)] border border-white/10 text-center"
            suppressHydrationWarning
          >
            {/* Background Animated Glows */}
            <motion.div 
              animate={{ 
                scale: [1, 1.15, 1],
                opacity: [0.25, 0.4, 0.25] 
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-24 -left-24 w-72 h-72 bg-[#F0970A]/20 rounded-full blur-[90px] pointer-events-none"
              aria-hidden="true"
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.3, 0.15] 
              }}
              transition={{ duration: 10, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-28 -right-28 w-80 h-80 bg-blue-500/15 rounded-full blur-[90px] pointer-events-none"
              aria-hidden="true"
            />

            {/* Content Wrapper */}
            <div className="relative z-10 max-w-3xl mx-auto">
              
              {/* Badge */}
              <motion.span 
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="inline-block text-[#F0970A] font-medium tracking-[0.18em] uppercase text-[11px] mb-4 px-3.5 py-1 bg-[#F0970A]/10 rounded-full border border-[#F0970A]/25"
                aria-hidden="true"
              >
                Free School ERP Demo
              </motion.span>
              
              {/* Heading */}
              <motion.h2 
                id="cta-heading"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-3 leading-tight tracking-tight"
                suppressHydrationWarning
              >
                Ready to simplify your school with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0970A] to-[#ffc14d]">
                  ConnectSkool?
                </span>
              </motion.h2>
              
              {/* Description */}
              <motion.p 
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-blue-100/75 text-sm md:text-base font-normal max-w-xl mx-auto mb-7 leading-relaxed"
                suppressHydrationWarning
              >
                Manage attendance, fees, exams, and parent updates in one place. Book a quick demo with our team.
              </motion.p>

              {/* Buttons Group */}
              <motion.div 
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
              >
                {/* Demo Button */}
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleOpenModal}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#F0970A] text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-[0_12px_28px_-8px_rgba(240,151,10,0.45)] border border-[#F0970A] hover:bg-white hover:text-[#1E4E6D] focus:outline-none focus:ring-2 focus:ring-[#F0970A] focus:ring-offset-2 focus:ring-offset-[#1E4E6D]"
                  aria-label="Book a free demo of ConnectSkool School ERP"
                  suppressHydrationWarning
                >
                  <HiOutlineCalendar size={18} aria-hidden="true" />
                  <span>Book Free Demo</span>
                </motion.button>

                {/* WhatsApp Button */}
                <motion.a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md text-white text-sm font-semibold rounded-xl transition-all duration-200 border border-white/20 hover:bg-white hover:text-[#1E4E6D] hover:border-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#F0970A] focus:ring-offset-2 focus:ring-offset-[#1E4E6D]"
                  aria-label="Chat with us on WhatsApp about ConnectSkool School ERP"
                  suppressHydrationWarning
                >
                  <FaWhatsapp size={18} className="text-[#25D366]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </motion.a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white/55 text-xs font-normal"
                suppressHydrationWarning
              >
                {trustBadges.map((badge) => (
                  <span key={badge.text} className="flex items-center gap-1.5">
                    <span className="text-[#F0970A]" aria-hidden="true">{badge.icon}</span>
                    {badge.text}
                  </span>
                ))}
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default CTASection