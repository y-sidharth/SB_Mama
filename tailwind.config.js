/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          warm: '#FBF4EA',
          glow: '#FDEBD6',
          dusk: '#F5E6F0',
        },
        surface: '#FFFCF8',
        ink: {
          DEFAULT: '#3A2E2A',
          soft: '#6B5C52',
          muted: '#9A8B80',
        },
        cta: {
          DEFAULT: '#DD6B4E',
          press: '#C25739',
          glow: '#F08060',
        },
        honey: { DEFAULT: '#F2B85C', light: '#FAD98A' },
        sage: { DEFAULT: '#9DB89A', light: '#C2D9BF' },
        sky: { DEFAULT: '#A8C4D4', light: '#C8DDE8' },
        rose: { DEFAULT: '#E8A598', light: '#F5CFC7' },
        lavender: { DEFAULT: '#C4B5DC', light: '#DDD4EE' },
        peach: { DEFAULT: '#FFCFB3', light: '#FFE8D6' },
        mint: { DEFAULT: '#B8D4C8', light: '#D4EBE2' },
        coral: '#FF8A70',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        chip: '18px',
        xl: '32px',
      },
      boxShadow: {
        warm: '0 12px 32px -8px rgba(120, 72, 48, 0.18)',
        'warm-sm': '0 6px 18px -6px rgba(120, 72, 48, 0.14)',
        'warm-lg': '0 24px 60px -12px rgba(120, 72, 48, 0.28)',
        glow: '0 0 40px -8px rgba(242, 184, 92, 0.55)',
        'glow-sky': '0 0 40px -8px rgba(168, 196, 212, 0.6)',
        'glow-sage': '0 0 40px -8px rgba(157, 184, 154, 0.55)',
        glass: '0 8px 32px rgba(120, 72, 48, 0.08), inset 0 1px 0 rgba(255,255,255,0.6)',
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #FBF4EA 0%, #FDEBD6 50%, #FBE1C4 100%)',
        'gradient-cta': 'linear-gradient(135deg, #DD6B4E 0%, #F2B85C 100%)',
        'gradient-sky': 'linear-gradient(135deg, #A8C4D4 0%, #C4B5DC 50%, #F2B85C 100%)',
        'gradient-sage': 'linear-gradient(135deg, #9DB89A 0%, #B8D4C8 50%, #A8C4D4 100%)',
        'gradient-rose': 'linear-gradient(135deg, #E8A598 0%, #FFCFB3 50%, #F2B85C 100%)',
        'gradient-gold': 'linear-gradient(135deg, #F2B85C 0%, #FFCFB3 100%)',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite',
        'gradient-shift': 'gradientShift 12s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      spacing: {
        'bottom-nav': '72px',
        'chat-bar': '64px',
      },
    },
  },
  plugins: [],
}
