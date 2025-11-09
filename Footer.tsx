'use client'

import Link from 'next/link'
import { Instagram, Linkedin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-black text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-heading font-bold mb-4">
              AXD <span className="text-accent-gold">Immobilien</span>
            </div>
            <p className="text-white/70 mb-6">
              Ihr vertrauenswürdiger Partner für Premium-Immobilieninvestments in Dubai seit 2004.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/axd.dxb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://linkedin.com/company/axd-immobilien"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-full flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:info@axd-immobilien.de"
                className="w-10 h-10 bg-white/10 hover:bg-accent-gold rounded-full flex items-center justify-center transition-colors"
                aria-label="E-Mail"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Schnellzugriff</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#eigenschaften" className="text-white/70 hover:text-accent-gold transition-colors">
                  Immobilien
                </Link>
              </li>
              <li>
                <Link href="#golden-visa" className="text-white/70 hover:text-accent-gold transition-colors">
                  Golden Visa
                </Link>
              </li>
              <li>
                <Link href="#marktanalyse" className="text-white/70 hover:text-accent-gold transition-colors">
                  Marktanalyse
                </Link>
              </li>
              <li>
                <Link href="#uber-uns" className="text-white/70 hover:text-accent-gold transition-colors">
                  Über uns
                </Link>
              </li>
              <li>
                <Link href="#kontakt" className="text-white/70 hover:text-accent-gold transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Dienstleistungen</h3>
            <ul className="space-y-3 text-white/70">
              <li>Off-Plan Investments</li>
              <li>Fix & Flip Beratung</li>
              <li>Golden Visa Unterstützung</li>
              <li>Immobilienverwaltung</li>
              <li>Marktanalysen</li>
              <li>Portfolio-Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+971XXXXXXXXX" className="text-white/70 hover:text-accent-gold transition-colors flex items-center gap-2">
                  <Phone size={16} />
                  +971 XX XXX XXXX
                </a>
              </li>
              <li>
                <a href="mailto:info@axd-immobilien.de" className="text-white/70 hover:text-accent-gold transition-colors flex items-center gap-2">
                  <Mail size={16} />
                  info@axd-immobilien.de
                </a>
              </li>
              <li className="text-white/70">
                Dubai Marina<br />
                Dubai, UAE
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="text-center">
              <div className="text-accent-gold font-bold mb-1">RERA Zertifiziert</div>
              <div className="text-xs text-white/60">Real Estate Regulatory Agency</div>
            </div>
            <div className="text-center">
              <div className="text-accent-gold font-bold mb-1">20+ Jahre</div>
              <div className="text-xs text-white/60">Markterfahrung</div>
            </div>
            <div className="text-center">
              <div className="text-accent-gold font-bold mb-1">€250M+</div>
              <div className="text-xs text-white/60">Transaktionsvolumen</div>
            </div>
            <div className="text-center">
              <div className="text-accent-gold font-bold mb-1">500+</div>
              <div className="text-xs text-white/60">Zufriedene Investoren</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <div>
            © {currentYear} AXD Immobilien. Alle Rechte vorbehalten.
          </div>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-accent-gold transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-accent-gold transition-colors">
              Datenschutz
            </Link>
            <Link href="/agb" className="hover:text-accent-gold transition-colors">
              AGB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
