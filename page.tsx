'use client'

import Hero from '@/components/Hero'
import Differentiators from '@/components/Differentiators'
import PropertyShowcase from '@/components/PropertyShowcase'
import GoldenVisaCalculator from '@/components/GoldenVisaCalculator'
import MarketInsights from '@/components/MarketInsights'
import ContactCTA from '@/components/ContactCTA'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import CustomCursor from '@/components/CustomCursor'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <Differentiators />
        <PropertyShowcase />
        <GoldenVisaCalculator />
        <MarketInsights />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
