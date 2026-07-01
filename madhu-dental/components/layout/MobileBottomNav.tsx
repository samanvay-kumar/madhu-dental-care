'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Phone, MessageCircle, CalendarDays } from 'lucide-react'

const items = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Call', href: 'tel:+919618890234', icon: Phone },
  { label: 'WhatsApp', href: 'https://wa.me/919618890234', icon: MessageCircle },
  { label: 'Book', href: '/contact', icon: CalendarDays },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-5 py-3 bg-surface/90 backdrop-blur-lg shadow-[0_-4px_20px_0_rgba(0,0,0,0.04)] rounded-t-2xl border-t border-outline-variant/10">
      {items.map(({ label, href, icon: Icon }) => {
        const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href) && href !== 'tel:+919618890234' && href !== 'https://wa.me/919618890234'
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all active:scale-90 ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container rounded-full px-5 py-1.5'
                : 'text-on-surface-variant/70'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
