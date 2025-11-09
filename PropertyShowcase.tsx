'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bed, Maximize, MapPin, TrendingUp, ArrowRight } from 'lucide-react'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const properties = [
  {
    id: 1,
    title: 'Luxusvilla Arabian Ranches 3',
    location: 'Arabian Ranches 3, Dubai',
    price: 1250000,
    bedrooms: 4,
    size: 320,
    roi: 87,
    delivery: 'Q4 2025',
    status: 'Off-Plan',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075',
  },
  {
    id: 2,
    title: 'Penthouse Dubai Marina',
    location: 'Dubai Marina',
    price: 2800000,
    bedrooms: 3,
    size: 280,
    roi: 45,
    delivery: 'Sofort',
    status: 'Bezugsfertig',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070',
  },
  {
    id: 3,
    title: 'Townhouse Dubai Hills Estate',
    location: 'Dubai Hills Estate',
    price: 1650000,
    bedrooms: 4,
    size: 295,
    roi: 62,
    delivery: 'Q2 2026',
    status: 'Off-Plan',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071',
  },
  {
    id: 4,
    title: 'Luxus-Apartment Downtown',
    location: 'Downtown Dubai',
    price: 1950000,
    bedrooms: 2,
    size: 180,
    roi: 38,
    delivery: 'Sofort',
    status: 'Bezugsfertig',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2035',
  },
  {
    id: 5,
    title: 'Villa Palm Jumeirah',
    location: 'Palm Jumeirah',
    price: 4500000,
    bedrooms: 5,
    size: 450,
    roi: 52,
    delivery: 'Q3 2025',
    status: 'Off-Plan',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070',
  },
  {
    id: 6,
    title: 'Penthouse The Valley',
    location: 'The Valley, Dubai',
    price: 890000,
    bedrooms: 3,
    size: 220,
    roi: 78,
    delivery: 'Q1 2026',
    status: 'Off-Plan',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053',
  },
]

function PropertyCard({ property }: { property: typeof properties[0] }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.5,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="luxury-card overflow-hidden cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-accent-gold text-primary-black px-4 py-2 text-sm font-semibold uppercase tracking-wider">
            {property.status}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm text-primary-black px-4 py-2 text-sm font-bold flex items-center gap-1">
            <TrendingUp size={16} className="text-green-600" />
            +{property.roi}% ROI
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-heading font-bold mb-2">{property.title}</h3>
        <div className="flex items-center text-neutral-600 mb-4">
          <MapPin size={16} className="mr-2" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <Bed size={20} className="text-accent-gold" />
            <div>
              <div className="text-sm font-semibold">{property.bedrooms}</div>
              <div className="text-xs text-neutral-600">Schlafzimmer</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Maximize size={20} className="text-accent-gold" />
            <div>
              <div className="text-sm font-semibold">{property.size} m²</div>
              <div className="text-xs text-neutral-600">Wohnfläche</div>
            </div>
          </div>
          <div>
            <div className="text-sm font-semibold">{property.delivery}</div>
            <div className="text-xs text-neutral-600">Fertigstellung</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-neutral-600 mb-1">Ab</div>
            <div className="text-2xl font-bold text-accent-gold">
              €{property.price.toLocaleString('de-DE')}
            </div>
          </div>
          <button className="btn-primary">
            Details
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PropertyShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState<'all' | 'off-plan' | 'ready'>('all')

  const filteredProperties = properties.filter((property) => {
    if (filter === 'all') return true
    if (filter === 'off-plan') return property.status === 'Off-Plan'
    if (filter === 'ready') return property.status === 'Bezugsfertig'
    return true
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.from(section.querySelector('h2'), {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
    })
  }, [])

  return (
    <section ref={sectionRef} id="eigenschaften" className="section bg-white">
      <div className="container">
        <h2 className="text-h1 text-center mb-4">
          Exklusive <span className="text-accent-gold">Premium-Immobilien</span>
        </h2>
        <p className="text-center text-xl text-neutral-700 mb-12 max-w-3xl mx-auto">
          Sorgfältig ausgewählte Investitionsmöglichkeiten mit nachweisbaren Renditen
          und erstklassigen Lagen in Dubais gefragtesten Communities.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-3 rounded-sm font-semibold transition-all ${
              filter === 'all'
                ? 'bg-accent-gold text-primary-black'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Alle Immobilien
          </button>
          <button
            onClick={() => setFilter('off-plan')}
            className={`px-6 py-3 rounded-sm font-semibold transition-all ${
              filter === 'off-plan'
                ? 'bg-accent-gold text-primary-black'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Off-Plan
          </button>
          <button
            onClick={() => setFilter('ready')}
            className={`px-6 py-3 rounded-sm font-semibold transition-all ${
              filter === 'ready'
                ? 'bg-accent-gold text-primary-black'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Bezugsfertig
          </button>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#kontakt" className="btn-primary">
            Alle Projekte ansehen
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
