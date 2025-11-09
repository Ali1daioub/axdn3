'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TrendingUp, FileText, Calendar, ArrowRight } from 'lucide-react'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const insights = [
  {
    id: 1,
    category: 'Marktanalyse',
    title: 'Dubai Immobilienmarkt Q4 2024: Preise steigen um 15%',
    excerpt: 'Der Dubai Immobilienmarkt zeigt weiterhin starkes Wachstum mit besonders hoher Nachfrage in Premium-Lagen wie Dubai Marina und Palm Jumeirah.',
    date: '15. November 2024',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
    readTime: '5 Min.',
  },
  {
    id: 2,
    category: 'Investment-Strategie',
    title: 'Fix & Flip: 87% ROI in Arabian Ranches - Unsere Fallstudie',
    excerpt: 'Wie einer unserer Investoren durch strategischen Kauf, Renovierung und Wiederverkauf in nur 18 Monaten außergewöhnliche Renditen erzielte.',
    date: '8. November 2024',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073',
    readTime: '8 Min.',
  },
  {
    id: 3,
    category: 'Golden Visa',
    title: 'Golden Visa 2025: Kompletter Leitfaden für DACH-Investoren',
    excerpt: 'Alles was Sie über die UAE Golden Visa wissen müssen - von Anforderungen über Vorteile bis zum Antragsprozess.',
    date: '1. November 2024',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2071',
    readTime: '12 Min.',
  },
]

function InsightCard({ insight }: { insight: typeof insights[0] }) {
  return (
    <article className="luxury-card overflow-hidden group">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={insight.image}
          alt={insight.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-accent-gold text-primary-black px-4 py-2 text-xs font-semibold uppercase tracking-wider">
            {insight.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 text-sm text-neutral-600 mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {insight.date}
          </span>
          <span className="flex items-center gap-1">
            <FileText size={14} />
            {insight.readTime}
          </span>
        </div>

        <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-accent-gold transition-colors">
          {insight.title}
        </h3>

        <p className="text-neutral-700 mb-6 line-clamp-3">
          {insight.excerpt}
        </p>

        <button className="text-accent-gold font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
          Weiterlesen
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  )
}

export default function MarketInsights() {
  const sectionRef = useRef<HTMLElement>(null)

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

    gsap.from(section.querySelectorAll('article'), {
      opacity: 0,
      y: 50,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
      },
    })
  }, [])

  return (
    <section ref={sectionRef} id="marktanalyse" className="section bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-h1 mb-4">
            Markt-<span className="text-accent-gold">Insights</span>
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Bleiben Sie informiert mit unseren exklusiven Marktanalysen,
            Investment-Strategien und Expertenwissen aus über 20 Jahren Erfahrung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>

        {/* Stats */}
        <div className="bg-neutral-100 rounded-lg p-8 md:p-12">
          <h3 className="text-2xl font-heading font-bold text-center mb-8">
            Dubai Immobilienmarkt auf einen Blick
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-accent-gold mb-2">+15%</div>
              <div className="text-sm text-neutral-700">Preisanstieg 2024</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-gold mb-2">7-9%</div>
              <div className="text-sm text-neutral-700">Mietrendite p.a.</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-gold mb-2">0%</div>
              <div className="text-sm text-neutral-700">Einkommensteuer</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-gold mb-2">2-5 J.</div>
              <div className="text-sm text-neutral-700">Ø Amortisationszeit</div>
            </div>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="mt-12 bg-gradient-to-r from-accent-navy to-accent-teal rounded-lg p-8 md:p-12 text-white text-center">
          <TrendingUp size={48} className="mx-auto mb-4" />
          <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
            Kostenloser Investment-Guide 2025
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            30 Seiten geballte Expertise - Marktanalyse, ROI-Strategien, Golden Visa Details.
            Exklusiv für anspruchsvolle Investoren.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Ihre E-Mail-Adresse"
              className="flex-1 px-6 py-4 rounded-sm text-primary-black focus:outline-none focus:ring-2 focus:ring-accent-gold"
              style={{ fontSize: '16px' }}
            />
            <button type="submit" className="btn-primary bg-accent-gold hover:bg-accent-gold/90">
              Jetzt herunterladen
            </button>
          </form>
          <p className="text-sm text-white/60 mt-4">
            Keine Spam-Mails. Jederzeit abmeldbar.
          </p>
        </div>
      </div>
    </section>
  )
}
