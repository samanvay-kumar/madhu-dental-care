import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, MessageCircle, Share2, Globe } from 'lucide-react'

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
]

export function Footer() {
  return (
    <footer className="bg-[#151718] border-t border-white/5 w-full text-neutral-300">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-20">
        {/* Clinic Banner Image */}
        <div className="relative w-full max-w-4xl mx-auto aspect-[3.22/1] overflow-hidden rounded-2xl border border-white/5 shadow-2xl mb-12 md:mb-16 bg-neutral-950">
          <Image
            src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782851848/Gemini_Generated_Image_7snhsd7snhsd7snh-clean_w6h1xo.jpg"
            alt="Madhu Dental Care Clinic Banner"
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            priority
            className="object-cover object-center block opacity-90"
          />
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 lg:divide-x lg:divide-white/10 mb-12 md:mb-16">
          {/* Column 1: Brand & Compassionate Intro */}
          <div className="flex flex-col gap-5 lg:pr-8">
            <Link href="/" className="flex items-center gap-3 tracking-tight group">
              <div className="relative w-10 h-10 shrink-0 rounded-full border border-white/15 p-0.5 bg-white/5 overflow-hidden">
                <Image
                  src="https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png"
                  alt="Madhu Dental Care Logo"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5 transition-transform duration-300 group-hover:rotate-6"
                />
              </div>
              <span className="font-extrabold text-white text-xl md:text-2xl">Madhu Dental Care</span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Creating confident smiles through compassionate care, advanced dentistry, and personalized treatment for every patient.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-1">
              <Link
                href="https://instagram.com/madhudentals_0234"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:border-white/30 hover:bg-white/5 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:border-white/30 hover:bg-white/5 hover:text-white transition-all"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="flex flex-col gap-5 lg:px-8">
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase">
              Contact Details
            </h4>
            <div className="flex flex-col gap-4 text-sm text-neutral-400">
              <div className="flex gap-3 items-start">
                <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  Hospital Lane, Near Sri Rama Orthopedic Hospital, Mahalaxmi Colony, Armur, Telangana – 503224
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-white/30 shrink-0" />
                <Link href="tel:+919618890234" className="hover:text-white transition-colors">
                  +91 96188 90234
                </Link>
              </div>
              <div className="flex gap-3 items-center">
                <MessageCircle className="w-4 h-4 text-white/30 shrink-0" />
                <Link href="https://wa.me/919618890234" className="hover:text-white transition-colors">
                  WhatsApp Us
                </Link>
              </div>
            </div>
          </div>

          {/* Column 3: Working Hours & Legal */}
          <div className="flex flex-col gap-5 lg:px-8">
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase">
              Working Hours
            </h4>
            <div className="flex flex-col gap-3 text-sm text-neutral-400">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-neutral-500">Mon – Sat</span>
                <span className="font-semibold text-white">10:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-neutral-500">Sunday</span>
                <span className="font-semibold text-white">By Appointment</span>
              </div>
            </div>

            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase mt-4">
              Legal
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-400">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Google Maps Embed */}
          <div className="flex flex-col gap-4 lg:pl-8">
            <h4 className="text-xs font-semibold tracking-widest text-white/40 uppercase">
              Clinic Location
            </h4>
            <div className="w-full h-44 rounded-xl overflow-hidden border border-white/5 shadow-md relative bg-neutral-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12429.925702749868!2d78.29291295166205!3d18.788374242456175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcdc18d88192d57%3A0x443d75f866875326!2sMADHU%20DENTAL%20CARE!5e0!3m2!1sen!2sin!4v1782855942661!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 opacity-80 hover:opacity-100 transition-opacity"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Madhu Dental Care Google Maps"
              />
            </div>
            <Link
              href="https://share.google/L7tUEvyGNqng1udTe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/50 hover:text-white transition-colors flex items-center gap-1 mt-1 justify-end"
            >
              Open in Google Maps ↗
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-500">
            © 2026 Madhu Dental Care. Boutique Excellence in Dentistry.
          </p>
          <p className="text-[10px] text-neutral-600 tracking-wider uppercase">
            Best Dental Clinic in Armur, Telangana
          </p>
        </div>
      </div>
    </footer>
  )
}
