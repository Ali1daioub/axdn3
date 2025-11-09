'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#eigenschaften', label: 'Immobilien' },
    { href: '#golden-visa', label: 'Golden Visa' },
    { href: '#marktanalyse', label: 'Marktanalyse' },
    { href: '#uber-uns', label: 'Über uns' },
    { href: '#kontakt', label: 'Kontakt' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-2xl font-heading font-bold text-primary-black">
              AXD <span className="text-accent-gold">Immobilien</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-neutral-800 hover:text-accent-gold transition-colors duration-300 uppercase tracking-wider"
              >
                {link.label}
              </Link>
            ))}
            
            <a
              href="tel:+971XXXXXXXXX"
              className="btn-primary flex items-center gap-2"
            >
              <Phone size={16} />
              <span className="hidden lg:inline">Jetzt anrufen</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-primary-black hover:text-accent-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary-white border-t border-neutral-200">
          <div className="container py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-lg font-medium text-neutral-800 hover:text-accent-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            
            <a
              href="tel:+971XXXXXXXXX"
              className="btn-primary w-full text-center"
            >
              <Phone size={16} />
              Jetzt anrufen
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
