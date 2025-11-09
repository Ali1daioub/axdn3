/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          black: '#1A1A1A',
          white: '#FAFAFA',
        },
        neutral: {
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          700: '#404040',
          800: '#2C2C2C',
          900: '#1A1A1A',
        },
        accent: {
          gold: '#C9A96E',
          'gold-light': 'rgba(201, 169, 110, 0.1)',
          navy: '#0A2540',
          teal: '#1B8B8F',
        },
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'sans-serif'],
        subheading: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        'hero': 'clamp(2.5rem, 6vw, 5rem)',
        'h1': 'clamp(2rem, 4vw, 3.5rem)',
        'h2': 'clamp(1.75rem, 3vw, 2.5rem)',
        'h3': 'clamp(1.25rem, 2vw, 1.75rem)',
        'body': 'clamp(1rem, 2vw, 1.125rem)',
      },
      spacing: {
        'section': 'clamp(4rem, 10vw, 8rem)',
      },
      boxShadow: {
        'luxury': '0 20px 60px rgba(0, 0, 0, 0.15)',
        'luxury-hover': '0 30px 80px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
