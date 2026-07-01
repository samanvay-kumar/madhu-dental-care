'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Specialists', href: '/about' },
  { label: 'Smile Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

const containerVariants = {
  hidden: { opacity: 0, y: -200, scale: 1 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      damping: 26,
      stiffness: 170,
      staggerChildren: 0.05,
      delayChildren: 0.05
    }
  },
  exit: {
    opacity: 0,
    y: -200,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: 'easeInOut' as const
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }
  }
}

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false)
  }, [pathname])

  const isHome = pathname === '/'
  const { scrollY } = useScroll()

  // Dynamic scroll-driven styles using Framer Motion transformations (constant across all pages)
  const width = useTransform(scrollY, [0, 150], ['100%', '96%'])
  const navTop = useTransform(scrollY, [0, 150], ['0px', '16px'])
  const borderRadius = useTransform(scrollY, [0, 150], ['0px', '9999px'])
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 150],
    ['rgba(93, 95, 95, 0)', 'rgba(93, 95, 95, 0.15)']
  )

  const borderColor = useTransform(
    scrollY,
    [0, 150],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.15)']
  )

  const paddingY = useTransform(scrollY, [0, 150], ['20px', '12px'])
  const paddingX = useTransform(scrollY, [0, 150], ['40px', '28px'])
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 150],
    ['blur(0px)', 'blur(6px)']
  )

  const boxShadow = useTransform(
    scrollY,
    [0, 150],
    ['none', '0 20px 40px -15px rgba(0, 0, 0, 0.3)']
  )

  // Dynamic scroll-driven text & element color adjustments to ensure readability on white backgrounds without outlines
  const textColor = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 1)', 'rgba(93, 95, 95, 1)'] : ['rgba(93, 95, 95, 1)', 'rgba(93, 95, 95, 1)']
  )
  
  const textMutedColor = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.7)', 'rgba(93, 95, 95, 0.7)'] : ['rgba(93, 95, 95, 0.7)', 'rgba(93, 95, 95, 0.7)']
  )

  const activeBorderColor = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 1)', 'rgba(93, 95, 95, 1)'] : ['rgba(93, 95, 95, 1)', 'rgba(93, 95, 95, 1)']
  )

  const logoBorderColor = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.2)', 'rgba(93, 95, 95, 0.2)'] : ['rgba(93, 95, 95, 0.2)', 'rgba(93, 95, 95, 0.2)']
  )

  const logoBg = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.05)', 'rgba(93, 95, 95, 0.05)'] : ['rgba(93, 95, 95, 0.05)', 'rgba(93, 95, 95, 0.05)']
  )

  const buttonBg = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 1)', 'rgba(93, 95, 95, 1)'] : ['rgba(93, 95, 95, 1)', 'rgba(93, 95, 95, 1)']
  )
  
  const buttonText = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(10, 10, 10, 1)', 'rgba(255, 255, 255, 1)'] : ['rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 1)']
  )

  const buttonBorder = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.1)', 'rgba(93, 95, 95, 0.15)'] : ['rgba(93, 95, 95, 0.15)', 'rgba(93, 95, 95, 0.15)']
  )

  const hoverBg = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.1)', 'rgba(93, 95, 95, 0.08)'] : ['rgba(93, 95, 95, 0.08)', 'rgba(93, 95, 95, 0.08)']
  )

  const rippleBg = useTransform(
    scrollY,
    [0, 150],
    isHome ? ['rgba(255, 255, 255, 0.22)', 'rgba(93, 95, 95, 0.12)'] : ['rgba(93, 95, 95, 0.12)', 'rgba(93, 95, 95, 0.12)']
  )

  return (
    <>
      <motion.nav
        style={{
          width,
          top: navTop,
          borderRadius,
          backgroundColor,
          borderColor,
          boxShadow,
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur,
          paddingTop: paddingY,
          paddingBottom: paddingY,
          paddingLeft: paddingX,
          paddingRight: paddingX,
          left: '50%',
          x: '-50%',
        }}
        className="fixed z-50 border transition-all duration-100 ease-out w-full max-w-7xl"
      >
        <div className="flex justify-between items-center max-w-container-max mx-auto w-full">
          {/* Logo (Left Side) */}
          <Link
            href="/"
            className="flex items-center gap-1.5 xs:gap-2.5 text-sm xs:text-base sm:text-lg md:text-xl font-bold tracking-tight group"
          >
            <motion.div 
              style={{ borderColor: logoBorderColor, backgroundColor: logoBg }}
              className="relative w-9 h-9 shrink-0 rounded-full border p-0.5 overflow-hidden"
            >
              <Image
                src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png"
                alt="Madhu Dental Care Logo"
                fill
                sizes="36px"
                className="object-contain p-0.5 transition-transform duration-300 group-hover:rotate-6"
              />
            </motion.div>
            <motion.span style={{ color: textColor }} className="font-bold">
              Madhu Dental Care
            </motion.span>
          </Link>

          {/* Links & CTA Button (Right Side) */}
          <div className="flex items-center gap-6 md:gap-8">
            {/* Desktop Links */}
            <div 
              className="hidden md:flex gap-2 items-center"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {links.map((link, index) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredIndex(index)}
                    className="text-label-md font-medium relative px-3.5 py-1.5 rounded-full block transition-colors duration-300"
                  >
                    {/* Hover Highlight Pill with Liquid/Water Ripple */}
                    <AnimatePresence>
                      {hoveredIndex === index && (
                        <motion.div
                          style={{ backgroundColor: hoverBg }}
                          className="absolute inset-0 rounded-full -z-10 overflow-hidden flex items-center justify-center"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                        >
                          {/* Expanding water ripple wave */}
                          <motion.span
                            style={{ backgroundColor: rippleBg }}
                            className="absolute w-12 h-12 rounded-full pointer-events-none"
                            initial={{ scale: 0, opacity: 0.8 }}
                            animate={{ scale: 4.5, opacity: 0 }}
                            transition={{ duration: 0.65, ease: [0.1, 0.8, 0.3, 1] }}
                          />
                          {/* Secondary subtle pulsing wave */}
                          <motion.span
                            style={{ backgroundColor: rippleBg }}
                            className="absolute w-12 h-12 rounded-full pointer-events-none"
                            initial={{ scale: 0, opacity: 0.5 }}
                            animate={{ scale: 3.5, opacity: 0 }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.1, 0.8, 0.3, 1] }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.span
                      style={{ color: isActive ? textColor : textMutedColor }}
                      className={isActive ? 'font-bold' : ''}
                    >
                      {link.label}
                    </motion.span>

                    {isActive && (
                      <motion.div
                        style={{ backgroundColor: activeBorderColor }}
                        className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full"
                      />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center">
              <Link href="tel:+919618890234">
                <motion.span
                  style={{ backgroundColor: buttonBg, color: buttonText, borderColor: buttonBorder }}
                  className="px-6 py-2 rounded-full font-semibold text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md block border"
                >
                  Book Appointment
                </motion.span>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all shadow-sm"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <motion.div style={{ color: textColor }} className="flex items-center justify-center">
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-x-0 top-0 z-50 md:hidden p-4 flex flex-col items-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[-1]"
              onClick={() => setMenuOpen(false)}
            />
            
            {/* Rolled Mobile Card Menu */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative w-full max-w-lg bg-[#222425] border border-white/10 rounded-[2rem] p-6 flex flex-col shadow-2xl h-auto overflow-hidden"
            >
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 rounded-full border border-white/20 p-0.5 overflow-hidden">
                    <Image
                      src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png"
                      alt="Madhu Dental Care Logo"
                      fill
                      sizes="32px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <span className="font-bold text-white text-sm">Madhu Dental Care</span>
                </div>
                
                {/* Close Button X */}
                <button
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-white/15 hover:bg-white/10 active:scale-90 transition-all text-white cursor-pointer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-3 py-2">
                {links.map((link) => {
                  const isActive = pathname === link.href
                  return (
                    <motion.div key={link.href} variants={itemVariants}>
                      <Link
                        href={link.href}
                        className={`text-base xs:text-lg font-medium block py-1.5 transition-colors duration-300 ${
                          isActive 
                            ? 'text-white font-semibold translate-x-1.5' 
                            : 'text-white/60 hover:text-white'
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        <div className="flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          )}
                          <span>{link.label}</span>
                        </div>
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              {/* Bottom CTA */}
              <motion.div variants={itemVariants} className="w-full pt-4 border-t border-white/10 mt-4">
                <Link
                  href="tel:+919618890234"
                  className="w-full py-3.5 rounded-full bg-white text-neutral-900 font-bold text-center text-label-md active:scale-95 transition-all shadow-lg block"
                  onClick={() => setMenuOpen(false)}
                >
                  Book Appointment
                </Link>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
