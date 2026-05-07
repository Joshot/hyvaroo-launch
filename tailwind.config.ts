import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep': '#070B14',
        'surface': '#0F172A',
        'accent-blue': '#4F8CFF',
        'accent-purple': '#7C3AED',
        'text-primary': '#F8FAFC',
        'text-muted': '#94A3B8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Cal Sans', 'Inter', 'ui-sans-serif'],
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #4F8CFF 0%, #7C3AED 100%)',
        'gradient-accent-rev': 'linear-gradient(135deg, #7C3AED 0%, #4F8CFF 100%)',
        'gradient-hero': 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79,140,255,0.18) 0%, transparent 70%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scroll': 'scroll 25s linear infinite',
        'gradient-x': 'gradient-x 4s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      boxShadow: {
        'glow-blue': '0 0 40px rgba(79,140,255,0.35)',
        'glow-purple': '0 0 40px rgba(124,58,237,0.35)',
        'glow-sm': '0 0 20px rgba(79,140,255,0.2)',
        'card': '0 1px 1px rgba(0,0,0,0.05), 0 4px 6px rgba(0,0,0,0.05), 0 24px 48px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
}

export default config
