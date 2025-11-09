'use client'

import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Crown, Star, Check, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const getVisaType = (amount: number) => {
  if (amount >= 2000000) {
    return {
      type: '10-Jahres Golden Visa',
      icon: Crown,
      color: 'from-amber-500 to-yellow-600',
      benefit: 'Für die ganze Familie + unbegrenzte Aufenthaltsdauer',
      features: [
        '10 Jahre Residenz erneubar',
        'Für Investor + Ehepartner + Kinder',
        'Keine Anwesenheitspflicht',
        'Vollständige Eigentumsrechte',
        'Zugang zu allen Emirates',
        'Unbegrenzte Einreisen',
      ],
    }
  } else if (amount >= 750000) {
    return {
      type: '5-Jahres Golden Visa',
      icon: Star,
      color: 'from-blue-500 to-cyan-600',
      benefit: 'Für Investor + Familie',
      features: [
        '5 Jahre Residenz erneubar',
        'Für Investor + Ehepartner',
        'Flexible Anwesenheit',
        'Eigentumsrechte',
        'Zugang zu UAE',
        'Multiple Entry Visa',
      ],
    }
  } else {
    return {
      type: '2-Jahres Investor Visa',
      icon: Check,
      color: 'from-emerald-500 to-teal-600',
      benefit: 'Erneuerbar nach 2 Jahren',
      features: [
        '2 Jahre Residenz',
        'Für Investor',
        'Erneubar',
        'Eigentumsrechte',
        'Business Setup möglich',
        'Familiennachzug möglich',
      ],
    }
  }
}

export default function GoldenVisaCalculator() {
  const [investment, setInvestment] = useState(750000)
  const visa = getVisaType(investment)
  const Icon = visa.icon
  const sectionRef = useRef<HTMLElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    if (resultRef.current) {
      gsap.fromTo(
        resultRef.current,
        { scale: 0.95, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
      )
    }
  }, [investment])

  return (
    <section ref={sectionRef} id="golden-visa" className="section bg-gradient-to-br from-neutral-900 to-primary-black text-white">
      <div className="container">
        <h2 className="text-h1 text-center mb-4">
          Golden Visa <span className="text-accent-gold">Rechner</span>
        </h2>
        <p className="text-center text-xl text-white/80 mb-16 max-w-3xl mx-auto">
          Entdecken Sie, welche Residenzmöglichkeiten Ihre Investition in Dubai bietet.
          Die UAE Golden Visa öffnet Türen zu einem steuerfreien Lifestyle.
        </p>

        <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-md rounded-lg p-8 md:p-12 border border-white/10">
          {/* Slider */}
          <div className="mb-12">
            <label className="block text-2xl font-heading font-bold mb-6 text-center">
              Investitionssumme: <span className="text-accent-gold">€{investment.toLocaleString('de-DE')}</span>
            </label>
            
            <input
              type="range"
              min="500000"
              max="5000000"
              step="50000"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent-gold"
              style={{
                background: `linear-gradient(to right, #C9A96E 0%, #C9A96E ${((investment - 500000) / (5000000 - 500000)) * 100}%, rgba(255,255,255,0.1) ${((investment - 500000) / (5000000 - 500000)) * 100}%, rgba(255,255,255,0.1) 100%)`
              }}
            />
            
            <div className="flex justify-between text-sm text-white/60 mt-2">
              <span>€500K</span>
              <span>€2.5M</span>
              <span>€5M</span>
            </div>
          </div>

          {/* Result */}
          <div ref={resultRef} className={`bg-gradient-to-br ${visa.color} rounded-lg p-8 md:p-12`}>
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <Icon size={40} className="text-white" />
              </div>
            </div>

            <h3 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
              {visa.type}
            </h3>
            
            <p className="text-xl text-center text-white/90 mb-8">
              {visa.benefit}
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {visa.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check size={20} className="text-white flex-shrink-0 mt-1" />
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>

            {/* Additional Benefits */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
              <h4 className="font-bold text-lg mb-4">Weitere Vorteile der UAE Residenz:</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>0% Einkommensteuer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>0% Kapitalertragssteuer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>Visumfreies Reisen in 90+ Länder</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>Erstklassige Gesundheitsversorgung</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>Top Internationale Schulen</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  <span>Politische & wirtschaftliche Stabilität</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a
                href="#kontakt"
                className="btn-primary bg-white text-primary-black hover:bg-white/90"
              >
                Kostenlose Golden Visa Beratung
                <ArrowRight size={20} />
              </a>
            </div>
          </div>

          <p className="text-center text-white/60 text-sm mt-6">
            * Die angezeigten Visa-Typen sind indikativ. Genaue Anforderungen können variieren.
            Wir beraten Sie individuell zu Ihren Optionen.
          </p>
        </div>
      </div>
    </section>
  )
}
