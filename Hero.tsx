'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, TrendingUp, Award, Shield } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    const content = contentRef.current
    const video = videoRef.current

    if (!hero || !content || !video) return

    // Initial fade-in animation
    gsap.from(content.children, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.3,
    })

    // Parallax effect on scroll
    gsap.to(video, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    gsap.to(content, {
      yPercent: 50,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
  }, [])

  return (
    <section ref={heroRef} className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Video Background */}
      <div ref={videoRef} className="video-background">
        {/* For demo, using a background image. Replace with actual video */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070)',
          }}
        />
        {/* Uncomment for actual video */}
        {/* <video autoPlay muted loop playsInline className="hidden md:block">
          <source src="/videos/dubai-skyline.mp4" type="video/mp4" />
          <source src="/videos/dubai-skyline.webm" type="video/webm" />
        </video> */}
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div ref={contentRef} className="max-w-4xl">
          <h1 className="text-hero font-heading text-primary-white mb-6">
            Exklusive Dubai-Immobilien
            <br />
            <span className="text-accent-gold">für anspruchsvolle Investoren</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 font-subheading max-w-2xl">
            Über 20 Jahre Expertise. €250+ Millionen Transaktionsvolumen.
            <br />
            Ihr vertrauenswürdiger Partner für Premium-Investments in Dubai.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#kontakt"
              className="btn-primary bg-accent-gold hover:bg-accent-gold/90 text-primary-black"
            >
              Kostenlose Erstberatung
              <ArrowRight size={20} />
            </a>
            
            <a
              href="#eigenschaften"
              className="btn-secondary border-white text-white hover:bg-white hover:text-primary-black"
            >
              Aktuelle Projekte entdecken
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md p-4 rounded-sm">
              <TrendingUp className="text-accent-gold flex-shrink-0" size={32} />
              <div>
                <div className="text-2xl font-bold text-white">20+</div>
                <div className="text-sm text-white/80">Jahre Erfahrung</div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md p-4 rounded-sm">
              <Award className="text-accent-gold flex-shrink-0" size={32} />
              <div>
                <div className="text-2xl font-bold text-white">€250M+</div>
                <div className="text-sm text-white/80">Transaktionsvolumen</div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/10 backdrop-blur-md p-4 rounded-sm">
              <Shield className="text-accent-gold flex-shrink-0" size={32} />
              <div>
                <div className="text-2xl font-bold text-white">€500K+</div>
                <div className="text-sm text-white/80">Mindestinvestition</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
