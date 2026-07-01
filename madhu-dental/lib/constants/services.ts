export interface ServiceItem {
  id: string
  icon: string          // Lucide icon name (string key)
  title: string
  description: string
  href: string
  featured?: boolean
  hasImage?: boolean
  imageSrc?: string
  imageAlt?: string
}

export const HOME_SERVICES: ServiceItem[] = [
  {
    id: 'digital-smile',
    icon: 'Sparkles',
    title: 'Digital Smile Design',
    description:
      'Visualize your transformation before we start. Advanced 3D modelling for perfect aesthetics.',
    href: '/services#smile-design',
  },
  {
    id: 'implants',
    icon: 'Layers',
    title: 'Boutique Implants',
    description:
      'Swedish titanium technology and custom zirconia crowns for lifetime durability.',
    href: '/services#implants',
  },
  {
    id: 'orthodontics',
    icon: 'Wand2',
    title: 'Clear Orthodontics',
    description:
      'The invisible path to alignment. Personalized aligner plans for children and adults.',
    href: '/services#orthodontics',
  },
  {
    id: 'painless',
    icon: 'HeartPulse',
    title: 'Painless Therapy',
    description:
      'Laser-assisted endodontics and specialized sedation for a stress-free experience.',
    href: '/services#painless',
  },
]

export const BENTO_SERVICES: ServiceItem[] = [
  {
    id: 'smile-design',
    icon: 'Wand2',
    title: 'Smile Design',
    description:
      'Our signature digital smile design process maps your facial proportions to create a harmonious, aesthetic result that is uniquely yours. Experience life-changing transformations with precision-crafted veneers and aesthetic contouring.',
    href: '/services#smile-design',
    featured: true,
    hasImage: true,
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTSwzNUCuH8dq0eonONFkuR3z8OVAhjpFpAp0f2kfE8Oxpl7hwlkCUo2kInaVTSZ33UHYbJ7wkIiVnwW34e2mtGFgfxf6IR-UupOBKOZ345mva6sVN9WMtqMRqjUGox10gYoxoGQyht8Dr3E3jW7nXu9G8FfPRqavmnQxkg8GMU1lJGfPPP4AohgiOygZbKQU2sJ7Cxj9RlwbcXoOrVHfvVQEgTKTc5AL7dOVaBMLpP3RW1VRSsTXxFBC4NcrGK22FJ4uO81W8rT8',
    imageAlt:
      'A macro photograph of a professional dental endodontic microscope in a brightly lit, minimalist dental clinic.',
  },
  {
    id: 'root-canal',
    icon: 'Wind',
    title: 'Root Canal Treatment',
    description:
      'Painless, high-precision endodontics utilizing advanced magnification to save your natural teeth and ensure long-term clinical success.',
    href: '/services#root-canal',
  },
  {
    id: 'cosmetic',
    icon: 'Gem',
    title: 'Cosmetic Dentistry',
    description:
      'From professional teeth whitening to aesthetic bonding, we offer a suite of treatments designed to enhance your smile\'s brilliance and symmetry.',
    href: '/services#cosmetic',
  },
  {
    id: 'aligners',
    icon: 'LayoutGrid',
    title: 'Aligners & Braces',
    description:
      'Clear aligners and modern orthodontic systems for discrete, effective tooth movement. Tailored solutions for children and adults.',
    href: '/services#aligners',
  },
  {
    id: 'crowns',
    icon: 'Building2',
    title: 'Crowns & Bridges',
    description:
      'High-strength ceramic restorations that replicate natural tooth anatomy. Durable solutions for restoring function and aesthetics.',
    href: '/services#crowns',
  },
  {
    id: 'implants-bento',
    icon: 'Layers',
    title: 'Dental Implants',
    description:
      'The gold standard for tooth replacement. Seamlessly integrated, natural-looking results that restore both function and confidence.',
    href: '/services#implants',
    hasImage: true,
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBrH9-S-ZXbvkDEy58MIr0sWk6vgVKoG6934kegFojyLxdufhU4zFWZEXc0uaDQWg3sUaeyeHmOwJ-jDdSSRRrfnqMDYJU1IbQLV6-Bg1kDNbTYPXurN8tYvYn_YEYf7iFA-OfbYPYgQ5cN_CKPcmZvekPUmrMGOfwxHcPo8kqdx4otcGgVxJHLZ1Iw_nlVd3jCXw9HostTEH883kRMVECt-r-EKvEm00JauGIsCI6iWLOX-cfyryylfc8n2qFiwDujO7inQeVVvLg',
    imageAlt: 'A clean, minimalist 3D rendering of a dental implant alongside a ceramic crown.',
  },
  {
    id: 'gum-care',
    icon: 'Zap',
    title: 'Gum Care & Laser Dentistry',
    description:
      'Advanced periodontal treatments using laser technology for minimally invasive gum therapy. Ensure the foundation of your smile is healthy and resilient.',
    href: '/services#gum-care',
  },
]
