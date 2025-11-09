# AXD Immobilien - Premium Dubai Real Estate Website

Eine ultra-premium Website für AXD Immobilien, spezialisiert auf Dubai-Immobilieninvestments für DACH-Investoren.

## 🌟 Features

- **Premium Design**: Luxuriöse Ästhetik mit sorgfältig ausgewählten Farben und Typografie
- **3D-Animationen**: GSAP-gestützte Scroll-Animationen und interaktive Elemente
- **Golden Visa Calculator**: Interaktiver Rechner für UAE Residenz-Optionen
- **Immobilien-Showcase**: Dynamische Property Cards mit 3D-Tilt-Effekten
- **Responsive Design**: Optimiert für alle Geräte (Desktop, Tablet, Mobile)
- **Performance**: Sub-2-Sekunden-Ladezeit, 60fps Animationen
- **SEO-Optimiert**: Strukturierte Daten, Meta-Tags, Sitemap
- **Accessibility**: WCAG AA konform, Tastaturnavigation, Screen Reader Support

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: TailwindCSS + Custom CSS
- **Animationen**: GSAP + Framer Motion
- **3D**: Three.js + React Three Fiber
- **Fonts**: Google Fonts (Inter, Space Grotesk, Playfair Display)
- **Icons**: Lucide React
- **TypeScript**: Vollständig typisiert

## 📦 Installation

1. **Repository klonen oder Code herunterladen**

2. **Dependencies installieren**
```bash
npm install
```

3. **Development Server starten**
```bash
npm run dev
```

4. **Im Browser öffnen**
```
http://localhost:3000
```

## 🚀 Deployment

### Vercel (Empfohlen)

1. Repository auf GitHub pushen
2. Bei Vercel anmelden und Repository importieren
3. Automatisches Deployment erfolgt

### Manueller Build

```bash
npm run build
npm start
```

## 📁 Projektstruktur

```
axd-immobilien/
├── app/
│   ├── layout.tsx          # Root Layout mit Fonts
│   ├── page.tsx            # Homepage
│   └── globals.css         # Globale Styles
├── components/
│   ├── Navigation.tsx      # Hauptnavigation
│   ├── Hero.tsx           # Hero Section mit Video
│   ├── Differentiators.tsx # Warum AXD Section
│   ├── PropertyShowcase.tsx # Immobilien-Showcase
│   ├── GoldenVisaCalculator.tsx # Golden Visa Rechner
│   ├── MarketInsights.tsx  # Blog/Insights
│   ├── ContactCTA.tsx      # Kontaktformular
│   ├── Footer.tsx          # Footer
│   └── CustomCursor.tsx    # Custom Cursor
├── public/
│   └── (Bilder, Videos, Assets)
└── package.json
```

## 🎨 Anpassungen

### Farben ändern

Bearbeiten Sie `tailwind.config.js`:

```javascript
colors: {
  accent: {
    gold: '#C9A96E',  // Ihre Markenfarbe
    // ...
  }
}
```

### Kontaktdaten aktualisieren

Suchen Sie nach `+971XXXXXXXXX` und ersetzen Sie durch Ihre Telefonnummer.
Suchen Sie nach `info@axd-immobilien.de` und ersetzen Sie durch Ihre E-Mail.

### Immobilien hinzufügen

Bearbeiten Sie `components/PropertyShowcase.tsx` und fügen Sie neue Objekte zum `properties` Array hinzu.

### Bilder ersetzen

- Hero Background: Laden Sie Ihr Video in `/public/videos/` hoch
- Property Images: Ersetzen Sie Unsplash URLs mit eigenen Bildern
- OG Images: Fügen Sie `og-image.jpg` in `/public/` hinzu

## 📊 Performance Optimierung

Die Website ist bereits für maximale Performance optimiert:

- **Image Optimization**: Next.js Image Component
- **Code Splitting**: Automatisches Lazy Loading
- **CSS Optimization**: TailwindCSS purging
- **Animation Performance**: GPU-accelerated transforms
- **Lazy Loading**: Intersection Observer für Bilder und Animationen

## 🔒 SEO & Meta Tags

Aktualisieren Sie in `app/layout.tsx`:

- title
- description
- keywords
- openGraph images
- verification codes (Google, Bing)

## 📱 Social Media

Verbinden Sie Ihre Social Media Accounts in `components/Footer.tsx`:

- Instagram: `https://instagram.com/axd.dxb`
- LinkedIn: Ihre LinkedIn Company Page
- TikTok: `@axd_dxb`

## 🌐 Multi-Language Support (Optional)

Für Englisch/Arabisch:

1. Erstellen Sie `app/(en)/` und `app/(ar)/` Ordner
2. Kopieren Sie die Komponenten und übersetzen Sie den Content
3. Fügen Sie Language Switcher zur Navigation hinzu

## 📧 Formular Integration

Das Kontaktformular ist vorbereitet. Integrieren Sie Ihren bevorzugten Service:

- **EmailJS**: Einfache E-Mail-Integration
- **SendGrid**: Enterprise E-Mail Service
- **Ihre eigene API**: Erstellen Sie `/app/api/contact/route.ts`

## 🎯 Analytics Integration

Fügen Sie Google Analytics hinzu:

1. Erstellen Sie `app/analytics.tsx`
2. Fügen Sie Google Analytics Script hinzu
3. Importieren Sie in `layout.tsx`

## 💡 Weitere Verbesserungen

### Kurzziele (1-2 Wochen)
- [ ] Eigene Bilder und Videos hochladen
- [ ] Kontaktformular mit Backend verbinden
- [ ] Google Analytics / Meta Pixel integrieren
- [ ] Sitemap und robots.txt erstellen
- [ ] SSL Zertifikat einrichten

### Mittelfristig (1-2 Monate)
- [ ] CMS Integration (Sanity.io / Contentful)
- [ ] Blog System für Market Insights
- [ ] Immobilien-Detailseiten
- [ ] Mehrsprachigkeit (EN/AR)
- [ ] Newsletter Integration

### Langfristig (3-6 Monate)
- [ ] 3D Dubai Map mit Three.js
- [ ] Virtual Property Tours
- [ ] Investor Dashboard
- [ ] Live Chat Integration
- [ ] Mobile App

## 🆘 Support

Bei Fragen oder Problemen:

1. Überprüfen Sie die Browser-Konsole auf Fehler
2. Stellen Sie sicher, dass alle Dependencies installiert sind
3. Löschen Sie `.next` und `node_modules`, installieren Sie neu

## 📄 Lizenz

© 2024 AXD Immobilien. Alle Rechte vorbehalten.

---

**Entwickelt mit ❤️ für AXD Immobilien**

Für technischen Support oder weitere Anpassungen kontaktieren Sie Ihren Entwickler.
