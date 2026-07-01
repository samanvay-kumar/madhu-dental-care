import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { Footer } from '@/components/layout/Footer'
import { StickyConversionBar } from '@/components/layout/StickyConversionBar'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Madhu Dental Care',
  description:
    'Experience premium dental care at Madhu Dental Care, the best dental clinic in Armur, Telangana. Boutique excellence in dentistry using advanced technology for your perfect smile.',
  keywords: [
    'Best Dental Clinic in Armur',
    'Dentist in Armur',
    'Root Canal in Armur',
    'Dental Implants Armur',
    'Smile Design Armur',
    'Dentist Near Sri Rama Orthopedic Hospital',
    'Armur Telangana Dentist',
  ],
  icons: {
    icon: 'https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png',
    shortcut: 'https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png',
    apple: 'https://res.cloudinary.com/dybpntnhv/image/upload/v1782851836/Gemini_Generated_Image_ch2s75ch2s75ch2s-clean-removebg-preview_ed55ty.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Madhu Dental Care',
    title: 'Madhu Dental Care',
    description:
      'Boutique excellence in dentistry. Advanced dental treatments by Dr. S. Nihar in Armur, Telangana.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'Madhu Dental Care',
  '@id': 'https://madhudental.in',
  url: 'https://madhudental.in',
  telephone: '+91-96188-90234',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hospital Lane, Near Sri Rama Orthopedic Hospital, Mahalaxmi Colony',
    addressLocality: 'Armur',
    postalCode: '503224',
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 18.7885,
    longitude: 78.2891,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '20:00',
  },
  priceRange: '₹₹',
  image: 'https://madhudental.in/og-image.jpg',
  sameAs: ['https://instagram.com/madhudentals_0234'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileBottomNav />
        <StickyConversionBar />
      </body>
    </html>
  )
}
