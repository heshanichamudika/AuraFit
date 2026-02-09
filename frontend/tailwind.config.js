/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'var(--color-border)', /* primary-opacity-12 */
        input: 'var(--color-input)', /* primary-opacity-12 */
        ring: 'var(--color-ring)', /* deep-purple-900 */
        background: 'var(--color-background)', /* warm-off-white */
        foreground: 'var(--color-foreground)', /* rich-black */
        primary: {
          DEFAULT: 'var(--color-primary)', /* deep-purple-900 */
          foreground: 'var(--color-primary-foreground)', /* white */
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', /* warm-taupe */
          foreground: 'var(--color-secondary-foreground)', /* white */
        },
        accent: {
          DEFAULT: 'var(--color-accent)', /* golden-bronze */
          foreground: 'var(--color-accent-foreground)', /* rich-black */
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', /* deep-burgundy */
          foreground: 'var(--color-destructive-foreground)', /* white */
        },
        success: {
          DEFAULT: 'var(--color-success)', /* forest-green */
          foreground: 'var(--color-success-foreground)', /* white */
        },
        warning: {
          DEFAULT: 'var(--color-warning)', /* rich-amber */
          foreground: 'var(--color-warning-foreground)', /* white */
        },
        error: {
          DEFAULT: 'var(--color-error)', /* deep-burgundy */
          foreground: 'var(--color-error-foreground)', /* white */
        },
        muted: {
          DEFAULT: 'var(--color-muted)', /* warm-card */
          foreground: 'var(--color-muted-foreground)', /* sophisticated-gray */
        },
        card: {
          DEFAULT: 'var(--color-card)', /* warm-card */
          foreground: 'var(--color-card-foreground)', /* dark-gray */
        },
        popover: {
          DEFAULT: 'var(--color-popover)', /* warm-card */
          foreground: 'var(--color-popover-foreground)', /* dark-gray */
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        caption: ['var(--font-caption)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)', /* 6px */
        md: 'var(--radius-md)', /* 12px */
        lg: 'var(--radius-lg)', /* 18px */
        xl: 'var(--radius-xl)', /* 24px */
      },
      spacing: {
        xs: 'var(--spacing-xs)', /* 6px */
        sm: 'var(--spacing-sm)', /* 12px */
        md: 'var(--spacing-md)', /* 18px */
        lg: 'var(--spacing-lg)', /* 24px */
        xl: 'var(--spacing-xl)', /* 36px */
        '2xl': 'var(--spacing-2xl)', /* 48px */
        '3xl': 'var(--spacing-3xl)', /* 72px */
        '4xl': 'var(--spacing-4xl)', /* 96px */
        '5xl': 'var(--spacing-5xl)', /* 144px */
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        'base': '250ms',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-out-right': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite',
        'slide-in-right': 'slide-in-right 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-out-right': 'slide-out-right 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-in': 'fade-in 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-out': 'fade-out 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scale-in 250ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      boxShadow: {
        'warm-sm': '0 2px 4px rgba(45, 27, 105, 0.08)',
        'warm': '0 4px 6px rgba(45, 27, 105, 0.1)',
        'warm-md': '0 6px 12px rgba(45, 27, 105, 0.12)',
        'warm-lg': '0 12px 24px rgba(45, 27, 105, 0.14)',
        'warm-xl': '0 24px 48px rgba(45, 27, 105, 0.16)',
        'warm-2xl': '0 32px 64px -16px rgba(45, 27, 105, 0.16)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
}