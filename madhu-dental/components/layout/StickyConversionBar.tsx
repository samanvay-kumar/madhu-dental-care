'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function StickyConversionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-1/2 z-40 hidden md:flex items-center gap-4 bg-neutral-950/80 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/10 shadow-lg text-white"
          style={{ x: '-50%' }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.35, ease: [0.2, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold whitespace-nowrap tracking-wide text-white/90">
            Ready for a transformation?
          </p>
          <div className="w-px h-5 bg-white/15" />
          <div className="flex gap-2">
            <Link
              href="tel:+919618890234"
              className="bg-white text-neutral-950 px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:bg-white/95 active:scale-95 transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              Book Appointment
            </Link>
            <Link
              href="https://wa.me/919618890234"
              className="bg-white/10 text-white px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-white/15 hover:bg-white/20 active:scale-95 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
