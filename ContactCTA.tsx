'use client'

import { useState } from 'react'
import { Phone, Mail, MessageCircle, MapPin, Send } from 'lucide-react'

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    investment: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    // Add your form submission logic here
    alert('Vielen Dank für Ihre Anfrage! Wir melden uns innerhalb von 24 Stunden bei Ihnen.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const whatsappMessage = encodeURIComponent(
    'Hallo AXD Immobilien, ich interessiere mich für Premium-Immobilien in Dubai und möchte mehr über Ihre Dienstleistungen erfahren.'
  )

  return (
    <section id="kontakt" className="section bg-neutral-100">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-h1 mb-4">
            Starten Sie Ihr <span className="text-accent-gold">Dubai-Investment</span>
          </h2>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
            Vereinbaren Sie eine kostenlose Erstberatung mit unseren Experten.
            Wir beantworten alle Ihre Fragen und entwickeln eine maßgeschneiderte Investitionsstrategie.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <div className="bg-white rounded-lg p-8 shadow-luxury mb-8">
              <h3 className="text-2xl font-heading font-bold mb-6">Kontaktieren Sie uns</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent-gold-light rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-accent-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Telefon</div>
                    <a href="tel:+971XXXXXXXXX" className="text-accent-gold hover:underline">
                      +971 XX XXX XXXX
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent-gold-light rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">E-Mail</div>
                    <a href="mailto:info@axd-immobilien.de" className="text-accent-gold hover:underline">
                      info@axd-immobilien.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent-gold-light rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-accent-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Büro Dubai</div>
                    <p className="text-neutral-700">
                      Dubai Marina<br />
                      Dubai, UAE
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/971XXXXXXXXX?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#25D366] hover:bg-[#20BD5A] text-white p-6 rounded-lg transition-colors shadow-luxury"
            >
              <div className="flex items-center gap-4">
                <MessageCircle size={32} />
                <div>
                  <div className="font-bold text-lg mb-1">WhatsApp Beratung</div>
                  <div className="text-sm text-white/90">
                    Sofortige Antworten auf Ihre Fragen
                  </div>
                </div>
              </div>
            </a>

            <div className="mt-8 p-6 bg-accent-gold-light rounded-lg">
              <h4 className="font-bold mb-2">🕒 Öffnungszeiten</h4>
              <div className="space-y-1 text-sm text-neutral-700">
                <div>Sonntag - Donnerstag: 9:00 - 18:00 GST</div>
                <div>Freitag - Samstag: Geschlossen</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg p-8 shadow-luxury">
            <h3 className="text-2xl font-heading font-bold mb-6">Anfrage senden</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Vollständiger Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="luxury-input w-full"
                  placeholder="Max Mustermann"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  E-Mail-Adresse *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="luxury-input w-full"
                  placeholder="max@beispiel.de"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Telefonnummer
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="luxury-input w-full"
                  placeholder="+49 XXX XXXXXXX"
                />
              </div>

              <div>
                <label htmlFor="investment" className="block text-sm font-semibold mb-2">
                  Geplante Investitionssumme
                </label>
                <select
                  id="investment"
                  name="investment"
                  value={formData.investment}
                  onChange={handleChange}
                  className="luxury-input w-full"
                >
                  <option value="">Bitte auswählen</option>
                  <option value="500k-750k">€500.000 - €750.000</option>
                  <option value="750k-1m">€750.000 - €1.000.000</option>
                  <option value="1m-2m">€1.000.000 - €2.000.000</option>
                  <option value="2m-5m">€2.000.000 - €5.000.000</option>
                  <option value="5m+">€5.000.000+</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Ihre Nachricht
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="luxury-input w-full resize-none"
                  placeholder="Erzählen Sie uns von Ihren Investitionszielen..."
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                <Send size={20} />
                Anfrage senden
              </button>

              <p className="text-xs text-neutral-600 text-center">
                Mit dem Absenden stimmen Sie unseren Datenschutzbestimmungen zu.
                Wir melden uns innerhalb von 24 Stunden bei Ihnen.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
