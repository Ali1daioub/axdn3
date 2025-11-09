'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Target, TrendingUp, Shield, Globe, Award, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const differentiators = [
  {
    icon: Target,
    title: 'Spezialisiert auf DACH-Investoren',
    description:
      'Wir verstehen Ihre Mentalität, Ihre Erwartungen und Ihre steuerlichen Anforderungen als deutscher, österreichischer oder Schweizer Investor.',
  },
  {
    icon: Award,
    title: '€250M+ Transaktionserfahrung',
    description:
      'Seit 2004 haben wir hunderte Investoren bei Premium-Immobilienkäufen in Dubai erfolgreich beraten.',
  },
  {
    icon: Shield,
    title: 'RERA-Zertifiziert & Transparent',
    description:
      'Vollständige Regulierung durch Dubai\'s Real Estate Regulatory Agency. Ihre Investition in sicheren Händen.',
  },
  {
    icon: Globe,
    title: 'Internationale Expertise',
    description:
      'Mehrsprachiges Team mit tiefen Kenntnissen sowohl des deutschen als auch des Dubai-Marktes.',
  },
  {
    icon: TrendingUp,
    title: 'Bewährte ROI-Strategien',
    description:
      'Unsere Investoren erzielen durchschnittlich 20-87% ROI durch strategische Off-Plan und Fix & Flip Investments.',
  },
  {
    icon: Users,
    title: 'White-Glove Service',
    description:
      'Von der ersten Beratung bis zur Schlüsselübergabe - persönliche Betreuung auf höchstem Niveau.',
  },
]

export default function Differentiators() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const cards = cardsRef.current

    if (!section || !title || !cards) return

    // Animate title
    gsap.from(title, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
      },
    })

    // Animate cards with stagger
    gsap.from(cards.children, {
      opacity: 0,
      y: 50,
      duration: 0.6,
      stagger: 0.15,
      scrollTrigger: {
        trigger: cards,
        start: 'top 80%',
      },
    })
  }, [])

  return (
    <section ref={sectionRef} id="uber-uns" className="section bg-neutral-100">
      <div className="container">
        <h2 ref={titleRef} className="text-h1 text-center mb-4">
          Warum <span className="text-accent-gold">500+ Investoren</span> uns vertrauen
        </h2>
        <p className="text-center text-xl text-neutral-700 mb-16 max-w-3xl mx-auto">
          Seit über zwei Jahrzehnten verbinden wir anspruchsvolle DACH-Investoren mit
          erstklassigen Dubai-Immobilien. Unser Erfolg basiert auf Expertise, Vertrauen und nachweisbaren Ergebnissen.
        </p>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="luxury-card p-8 group cursor-pointer"
              >
                <div className="w-16 h-16 bg-accent-gold-light rounded-full flex items-center justify-center mb-6 group-hover:bg-accent-gold transition-colors duration-300">
                  <Icon className="text-accent-gold group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="text-h3 mb-4">{item.title}</h3>
                <p className="text-neutral-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 bg-gradient-to-r from-accent-navy to-accent-teal p-8 md:p-12 rounded-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80 text-sm uppercase tracking-wider">Zufriedene Investoren</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">€250M+</div>
              <div className="text-white/80 text-sm uppercase tracking-wider">Transaktionsvolumen</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">87%</div>
              <div className="text-white/80 text-sm uppercase tracking-wider">Höchster ROI</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">20+</div>
              <div className="text-white/80 text-sm uppercase tracking-wider">Jahre Expertise</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
