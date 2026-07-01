import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Material You – Grey & White palette only
        background: '#f9f9fb',
        surface: '#f9f9fb',
        'surface-bright': '#f9f9fb',
        'surface-dim': '#d9dadc',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f3f3f5',
        'surface-container': '#eeeef0',
        'surface-container-high': '#e8e8ea',
        'surface-container-highest': '#e2e2e4',
        'surface-variant': '#e2e2e4',
        primary: '#5d5f5f',
        'on-primary': '#ffffff',
        'primary-fixed': '#e2e2e2',
        'primary-fixed-dim': '#c6c6c7',
        'on-primary-fixed': '#1a1c1c',
        'on-primary-fixed-variant': '#454747',
        'primary-container': '#ffffff',
        'on-primary-container': '#747676',
        secondary: '#5f5e60',
        'on-secondary': '#ffffff',
        'secondary-container': '#e2dfe1',
        'on-secondary-container': '#636264',
        'secondary-fixed': '#e4e2e4',
        'secondary-fixed-dim': '#c8c6c8',
        'on-secondary-fixed': '#1b1b1d',
        'on-secondary-fixed-variant': '#474649',
        'inverse-surface': '#2f3132',
        'inverse-on-surface': '#f0f0f2',
        'inverse-primary': '#c6c6c7',
        'on-background': '#1a1c1d',
        'on-surface': '#1a1c1d',
        'on-surface-variant': '#444748',
        'surface-tint': '#5d5f5f',
        outline: '#747878',
        'outline-variant': '#c4c7c8',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
      },
      borderRadius: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
      spacing: {
        'container-max': '1200px',
        'margin-mobile': '20px',
        'margin-desktop': '64px',
        gutter: '24px',
        'unit': '8px',
        'section-padding': '120px',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-lg-mobile': ['40px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['48px', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        'headline-lg-mobile': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-md': ['32px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        'body-lg': ['20px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'body-md': ['17px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '500' }],
      },
      maxWidth: {
        'container-max': '1200px',
      },
      boxShadow: {
        soft: '0 30px 60px -12px rgba(0,0,0,0.03), 0 18px 36px -18px rgba(0,0,0,0.03)',
        apple: '0 30px 60px -12px rgba(0,0,0,0.05), 0 18px 36px -18px rgba(0,0,0,0.05)',
        premium: '0 10px 40px -10px rgba(0,0,0,0.05)',
      },
      keyframes: {
        bounce: {
          '0%, 100%': { transform: 'translateY(-10%)' },
          '50%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
