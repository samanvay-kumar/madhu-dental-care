'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { CalendarDays, MessageCircle, ChevronDown, X } from 'lucide-react'

const sentences = [
  "We deliver honest, patient-first dental care focused on long-term oral health and comfort.",
  "Proudly serving the Armur community with transparent treatment planning and modern diagnostics.",
  "Our team values gentle, conservative treatments to keep your natural smile healthy for life."
]

export function HeroSection() {
  const { scrollY } = useScroll()
  const scale = useTransform(scrollY, [0, 800], [1, 1.28])
  const y = useTransform(scrollY, [0, 800], [0, 60])
  const [index, setIndex] = useState(0)
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false)
  const [patientName, setPatientName] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [reasonForVisit, setReasonForVisit] = useState('General Consultation')
  const [preferredDate, setPreferredDate] = useState('')

  const handleWhatsappSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Construct message
    const message = `Hello Madhu Dental Care, I would like to book an appointment.\n\n` +
      `*Patient Name:* ${patientName}\n` +
      `*Mobile Number:* ${mobileNumber}\n` +
      `*Reason for Visit:* ${reasonForVisit}\n` +
      `*Preferred Date:* ${preferredDate}`
      
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/919618890234?text=${encodedMessage}`
    
    window.open(whatsappUrl, '_blank')
    setIsWhatsappModalOpen(false)
    
    // Reset form
    setPatientName('')
    setMobileNumber('')
    setReasonForVisit('General Consultation')
    setPreferredDate('')
  }

  // Rotate sentences every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % sentences.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-[100svh] flex items-center pt-16 md:pt-0 overflow-hidden">
      {/* Background image & zoom container */}
      <motion.div style={{ scale, y }} className="absolute inset-0 z-0 origin-center">
        <Image
          src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782852063/29ce21ec-15bf-434b-a5dd-c250a32a6c2d.png"
          alt="Madhu Dental Care premium clinic background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      
      {/* Premium dark vignette overlay for high text contrast */}
      <div className="absolute inset-0 z-1 bg-black/35" />

      {/* Content */}
      <div className="relative z-10 max-w-container-max mx-auto px-5 md:px-16 w-full py-10 xs:py-12 sm:py-16 lg:py-0">
        <div className="grid grid-cols-12 gap-4 sm:gap-8 lg:gap-16 items-center">
          {/* Left Side: Content */}
          <motion.div
            className="col-span-7 lg:col-span-8 w-full"
            initial={{ opacity: 0, scale: 0.84, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Badge */}
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 text-white font-medium text-[9px] sm:text-label-md mb-4 sm:mb-6 border border-white/20 backdrop-blur-sm truncate max-w-full">
                Patient-First Dental Care · Armur, Telangana
              </span>
            </div>
   
            {/* Headline */}
            <h1 className="text-lg xs:text-xl sm:text-display-lg-mobile md:text-display-lg font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-sm">
              The Future of
              <br />
              Precision Dentistry.
            </h1>
   
            {/* Subtext with popup animation */}
            <div className="min-h-[48px] xs:min-h-[64px] sm:min-h-[72px] md:min-h-[56px] mb-6 sm:mb-10 flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  className="text-[10px] xs:text-xs sm:text-body-lg text-white/85 max-w-lg leading-relaxed drop-shadow-sm"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.2, 1, 0.3, 1] }}
                >
                  {sentences[index]}
                </motion.p>
              </AnimatePresence>
            </div>
   
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full">
              <Link
                href="/contact"
                className="px-4 py-2.5 sm:px-8 sm:py-4 bg-white text-primary rounded-full text-[10px] sm:text-label-md font-semibold flex items-center justify-center gap-1.5 hover:bg-white/95 hover:shadow-xl transition-all active:scale-95 group shadow-sm w-full sm:w-auto"
              >
                <span>Book Consultation</span>
                <CalendarDays className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <button
                onClick={() => setIsWhatsappModalOpen(true)}
                className="px-4 py-2.5 sm:px-8 sm:py-4 bg-white/10 text-white rounded-full text-[10px] sm:text-label-md font-semibold flex items-center justify-center gap-1.5 border border-white/20 hover:bg-white/20 backdrop-blur-sm transition-all active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>WhatsApp Us</span>
              </button>
            </div>

            {/* Timings */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-white/70 text-[10px] xs:text-xs">
              <span className="font-semibold text-white">Hours:</span>
              <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
              <span className="hidden xs:inline text-white/30">|</span>
              <span>Sunday: By Appointment</span>
            </div>
          </motion.div>

          {/* Right Side: Video Card */}
          <motion.div
            className="col-span-5 lg:col-span-4 w-full flex justify-end"
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="relative w-full max-w-[140px] xs:max-w-[180px] sm:max-w-[280px] lg:max-w-[320px] aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 apple-shadow group/video hover:scale-[1.02] transition-all duration-500 bg-transparent">
              <video
                src="https://res.cloudinary.com/dybpntnhv/video/upload/v1782885807/Tooth_Surgery_zkvf1u.mp4"
                className="w-full h-full object-cover rounded-2xl bg-transparent"
                autoPlay
                loop
                muted
                playsInline
              />
              
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover/video:opacity-80 transition-opacity duration-300 pointer-events-none" />

              {/* Glass Badge Overlay */}
              <div className="absolute top-[3px] left-[3px] sm:top-1.5 sm:left-1.5 px-[4px] py-[1px] sm:px-2 sm:py-0.5 rounded-full bg-black/40 backdrop-blur-sm border-[0.5px] border-white/10 text-[4px] xs:text-[5px] sm:text-[7px] font-bold text-white uppercase tracking-wider flex items-center gap-[2px] sm:gap-1">
                <span className="w-[2px] h-[2px] sm:w-[3px] sm:h-[3px] rounded-full bg-red-500 animate-pulse" />
                Clinical Excellence
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-scroll-bounce">
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-white/60" />
      </div>

      {/* WhatsApp Modal Form */}
      <AnimatePresence>
        {isWhatsappModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setIsWhatsappModalOpen(false)}
            />

            {/* Modal Card (Pop-up Animation) */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative bg-[#222425] border border-white/10 w-full max-w-md rounded-3xl p-6 md:p-8 text-white shadow-2xl z-10"
            >
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-400" />
                  Connect on WhatsApp
                </h3>
                <button
                  onClick={() => setIsWhatsappModalOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-white/15 hover:bg-white/10 text-white cursor-pointer active:scale-90 transition-transform"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleWhatsappSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 focus:border-white/30 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter phone number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 focus:border-white/30 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                    Reason for Visit
                  </label>
                  <select
                    value={reasonForVisit}
                    onChange={(e) => setReasonForVisit(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 focus:border-white/30 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="General Consultation" className="bg-[#222425]">General Consultation</option>
                    <option value="Teeth Cleaning & Scaling" className="bg-[#222425]">Teeth Cleaning & Scaling</option>
                    <option value="Root Canal Treatment" className="bg-[#222425]">Root Canal Treatment</option>
                    <option value="Cosmetic Dentistry" className="bg-[#222425]">Cosmetic Dentistry</option>
                    <option value="Braces & Aligners" className="bg-[#222425]">Braces & Aligners</option>
                    <option value="Dental Implants" className="bg-[#222425]">Dental Implants</option>
                    <option value="Tooth Extraction" className="bg-[#222425]">Tooth Extraction</option>
                    <option value="Other" className="bg-[#222425]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                    Preferred Appointment Date
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 focus:border-white/30 rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors cursor-pointer"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-white hover:bg-white/90 active:scale-[0.98] text-neutral-900 font-bold transition-all flex items-center justify-center gap-2 cursor-pointer mt-6"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Message</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
