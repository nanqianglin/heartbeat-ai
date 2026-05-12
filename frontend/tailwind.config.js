/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        // Velvet Rose palette
        cream: {
          50: '#fdfbf9',
          100: '#faf7f4',
          200: '#f5f0ea',
          300: '#efe8df',
          400: '#e8dcd0',
        },
        rose: {
          50: '#faf3f0',
          100: '#f5e6e0',
          200: '#edcfc4',
          300: '#e0b2a3',
          400: '#d49582',
          500: '#c97d60',   // Primary - terracotta rose
          600: '#b5684e',
          700: '#97533f',
          800: '#7d4435',
          900: '#653a2f',
        },
        burgundy: {
          50: '#f7f0f3',
          100: '#ede0e5',
          200: '#d9bec8',
          300: '#bf97a5',
          400: '#a57082',
          500: '#8a5668',
          600: '#724455',
          700: '#5d2e46',   // Deep burgundy for headings
          800: '#4a2538',
          900: '#3a1e2c',
        },
        clay: {
          50: '#faf6f4',
          100: '#f2eae5',
          200: '#e2d4cb',
          300: '#ccb7a8',
          400: '#b89a86',
          500: '#b87d6d',   // Earthy accent
          600: '#9e6858',
          700: '#845449',
          800: '#6c463d',
          900: '#593b34',
        },
        ink: {
          50: '#f5f4f4',
          100: '#e8e5e4',
          200: '#d4cfcd',
          300: '#b8b0ad',
          400: '#978b87',
          500: '#7d706c',
          600: '#655b58',
          700: '#524947',
          800: '#4a3d3a',   // Warm charcoal - body text
          900: '#3d3230',
        },
        gold: {
          50: '#fdf9f3',
          100: '#faf1e2',
          200: '#f4e0c0',
          300: '#ecc995',
          400: '#e8c9a0',   // Soft gold highlight
          500: '#d4a76a',
          600: '#bf8d4a',
          700: '#9f733a',
          800: '#825e32',
          900: '#6b4e2b',
        },
        // Risk assessment colors - desaturated to match palette
        danger: {
          safe: '#7a9e7e',
          low: '#c9a44b',
          medium: '#d4864c',
          high: '#c9705a',
          critical: '#7b4f7a',
        },
      },
      fontFamily: {
        display: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
        body: ['"PingFang SC"', '"Hiragino Sans GB"', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
        '4xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 16px -4px rgba(74, 61, 58, 0.06), 0 1px 3px -1px rgba(74, 61, 58, 0.04)',
        'card': '0 4px 24px -6px rgba(74, 61, 58, 0.08), 0 2px 6px -2px rgba(74, 61, 58, 0.04)',
        'elevated': '0 8px 32px -8px rgba(74, 61, 58, 0.12), 0 2px 8px -2px rgba(74, 61, 58, 0.06)',
        'glow': '0 0 40px -8px rgba(201, 125, 96, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up-delayed': 'slideUp 0.6s 0.15s cubic-bezier(0.16, 1, 0.3, 1) both',
        'heartbeat': 'heartbeat 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.08)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.06)' },
          '56%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
