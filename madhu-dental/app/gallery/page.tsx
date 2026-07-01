import type { Metadata } from 'next'
import Image from 'next/image'
import { FadeUp, StaggerContainer, StaggerItem } from '@/components/animations/MotionWrapper'

export const metadata: Metadata = {
  description:
    "Explore the Madhu Dental Care smile gallery. See before-and-after transformations and premium clinic photography from Armur's leading dental clinic.",
}

const clinicImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMy8UkwOo4GESc8w18vglIppSpvw9eZWGx_PpBnjdauy-jEEixABcWwUf9AgE6nNopow1_ktC4FRYBt4S66SB2WCANXOGZHwzDfFnI5dnErGmfvEYrYqQ4wAJUjLHSOOFoQKy9Ar4rViSXtgJGByV-c__blh57UoeR4Ze-gsxNyOicI1leuPFfae1vRZl7wizmLkmV-YS_vrqmGdVswdKS_GtbKfX2iJUTnLRQRDElIClQ6sJuIBP7-WTu2eMsJXUNlGiJC-yXQ-E',
    alt: 'Madhu Dental Care clinic waiting area with modern Scandinavian design',
    label: 'Patient Reception',
    aspect: 'aspect-video',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmfYD7dYBBsFVpif8PFfAHB9ENaarngvQ54K4Jh0qv1RRyxWnjnAjSlDjNFMqCzT2qFCn3FJRTDrBU48vtG5xH9XiekzsR4jHTzGUbUMCUe9FaiEr39vmkdrJzo1vspjDjdW60Du95AKWB_7S8T3jvC4Bwwg4uf8lI-NzSRgpZYRLCnQ4dVNN3i3TjqcfnQlIdMJlAGbtGkr9G_Pnz0nfcVRw_8eTr6HiySypcAETeOdaLoYfSpOZJ7DJE-I02KFE3hmQn6_aiJow',
    alt: 'State-of-the-art dental treatment suite with sleek white chair',
    label: 'Clinical Suite',
    aspect: 'aspect-video',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbJPQ1CCbVWXj6Ps6Kl0n9Ct3dz86pBJoJ5SKZ2C0ebHvLmPx8wcc2TvwcOIGOgij1Fv-9kDke6h3m6oigdcwD6yzxVOXlEtZ3QistKL5GYVazS3pp52v2ScxlmcQKkLGGiRvNe4DF2Svv6IoL6U_YFlso_3uLNfvkJKz9BjPZHxlO6l5-4BJoUw54lhngsMCgRcTdQTfjPmApwGz_GaUYWuMaBrykdTCxCXVOF-krdeCvgLyhX7RvbAasIjKgGRc4fpDm15EjqCw',
    alt: 'Advanced 3D dental diagnostic scanner with precision engineering',
    label: 'Digital Diagnostics',
    aspect: 'aspect-square',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARBKz_PopRvXIk9F4UfFltOF8d5D8sT9G73XcgoOpYK66WElACCW9qzEg1tFNOODynhrnYHl-QmQjuLog4ybHLne-oNBpJxQ2973XouImfpLl9pzX59fM-3qyUwvtvQnhDSzgu5mW9EI3r5i-I6EvVVjTXx5rZZJKFiqQ0j4uRNby0xwaJgovYV1_iKRO9GLdRJC9ONbhI6RzUNY_Eg3c9-GQjMgyL3jMSmibPNMrgibpRTvjXk9xXAgcGYC9bVD9nffRJGeNOX5Y',
    alt: 'Advanced intraoral camera on a pristine white dental tray',
    label: 'Intraoral Imaging',
    aspect: 'aspect-square',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTSwzNUCuH8dq0eonONFkuR3z8OVAhjpFpAp0f2kfE8Oxpl7hwlkCUo2kInaVTSZ33UHYbJ7wkIiVnwW34e2mtGFgfxf6IR-UupOBKOZ345mva6sVN9WMtqMRqjUGox10gYoxoGQyht8Dr3E3jW7nXu9G8FfPRqavmnQxkg8GMU1lJGfPPP4AohgiOygZbKQU2sJ7Cxj9RlwbcXoOrVHfvVQEgTKTc5AL7dOVaBMLpP3RW1VRSsTXxFBC4NcrGK22FJ4uO81W8rT8',
    alt: 'Professional dental endodontic microscope in minimalist clinic',
    label: 'Precision Equipment',
    aspect: 'aspect-video',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrH9-S-ZXbvkDEy58MIr0sWk6vgVKoG6934kegFojyLxdufhU4zFWZEXc0uaDQWg3sUaeyeHmOwJ-jDdSSRRrfnqMDYJU1IbQLV6-Bg1kDNbTYPXurN8tYvYn_YEYf7iFA-OfbYPYgQ5cN_CKPcmZvekPUmrMGOfwxHcPo8kqdx4otcGgVxJHLZ1Iw_nlVd3jCXw9HostTEH883kRMVECt-r-EKvEm00JauGIsCI6iWLOX-cfyryylfc8n2qFiwDujO7inQeVVvLg',
    alt: 'Dental implant 3D rendering alongside ceramic crown',
    label: 'Implant Technology',
    aspect: 'aspect-square',
  },
]

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <FadeUp className="max-w-container-max mx-auto px-5 md:px-16 mb-20 text-center">
        <h1 className="text-display-lg-mobile md:text-display-lg font-bold text-on-background mb-6">
          Smile Gallery
        </h1>
        <p className="text-body-lg text-on-secondary-container max-w-2xl mx-auto leading-relaxed">
          A window into our world — from cutting-edge treatment suites to the
          precision technology that makes extraordinary results possible.
        </p>
      </FadeUp>

      {/* Gallery Grid */}
      <div className="max-w-container-max mx-auto px-5 md:px-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {clinicImages.map((img) => (
            <StaggerItem key={img.label}>
              <div className="relative overflow-hidden rounded-xl group soft-shadow border border-outline-variant/15">
                <div className={`relative ${img.aspect}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* Label overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-350">
                  <span className="text-white font-semibold text-label-md">
                    {img.label}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Before/After section */}
      <section className="mt-32 bg-surface-container-low py-24">
        <div className="max-w-container-max mx-auto px-5 md:px-16">
          <FadeUp className="text-center mb-16">
            <h2 className="text-headline-lg font-semibold text-on-surface mb-4">
              Transformations
            </h2>
            <p className="text-body-md text-on-surface-variant max-w-xl mx-auto leading-relaxed">
              Real results from real patients. Each smile is a unique story of
              precision, care, and artistry.
            </p>
          </FadeUp>

          {/* Before/After cards — horizontal scroll */}
          <div className="flex gap-gutter overflow-x-auto hide-scrollbar pb-4">
            {[
              {
                before: 'Before treatment — crowded teeth',
                after: 'After clear aligners — perfect alignment',
                treatment: 'Clear Orthodontics',
              },
              {
                before: 'Before — stained and chipped enamel',
                after: 'After smile design — veneers and whitening',
                treatment: 'Smile Design',
              },
              {
                before: 'Before — missing molar',
                after: 'After — seamless dental implant',
                treatment: 'Dental Implants',
              },
            ].map((item) => (
              <div
                key={item.treatment}
                className="min-w-[280px] md:min-w-[340px] bg-surface-container-lowest rounded-xl overflow-hidden soft-shadow border border-outline-variant/15 shrink-0"
              >
                <div className="grid grid-cols-2 h-40">
                  <div className="bg-surface-container flex items-center justify-center p-4">
                    <div className="text-center">
                      <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                        Before
                      </div>
                      <div className="w-12 h-12 rounded-full bg-surface-container-high mx-auto flex items-center justify-center">
                        <span className="text-xl">🦷</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary flex items-center justify-center p-4">
                    <div className="text-center">
                      <div className="text-xs font-bold uppercase tracking-widest text-on-primary/70 mb-2">
                        After
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white/20 mx-auto flex items-center justify-center">
                        <span className="text-xl">😁</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                    {item.treatment}
                  </div>
                  <p className="text-on-surface-variant text-xs md:text-sm leading-relaxed">
                    {item.before} → {item.after}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
