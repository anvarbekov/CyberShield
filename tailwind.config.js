/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
    './src/sections/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        syne:    ['var(--font-display)', 'sans-serif'],  // alias
        body:    ['var(--font-body)', 'sans-serif'],
        sans:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      colors: {
        /* Brand palette */
        cyber: {
          50:  '#f0fffe',
          100: '#ccfffe',
          200: '#99fffd',
          300: '#56fff9',
          400: '#0df4f0',
          500: '#00d4cc',          // Primary neon cyan
          600: '#00a8a3',
          700: '#00837f',
          800: '#006866',
          900: '#065554',
        },
        threat: {
          low:    '#22d3a7',
          medium: '#f59e0b',
          high:   '#f97316',
          critical: '#ef4444',
        },
        neon: {
          green:  '#39ff14',
          blue:   '#00d4ff',
          purple: '#bf5af2',
          pink:   '#ff2d78',
          yellow: '#ffff00',
        },
        surface: {
          dark:  '#080c14',
          card:  '#0d1117',
          glass: 'rgba(13, 17, 23, 0.7)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'cyber-grid': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='rgba(0,212,204,0.07)' stroke-width='1'/%3E%3C/svg%3E\")",
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'neon':      '0 0 20px rgba(0, 212, 204, 0.4), 0 0 40px rgba(0, 212, 204, 0.2)',
        'neon-lg':   '0 0 30px rgba(0, 212, 204, 0.6), 0 0 60px rgba(0, 212, 204, 0.35)',
        'neon-cyan': '0 0 20px rgba(0, 212, 204, 0.4), 0 0 40px rgba(0, 212, 204, 0.2)',
        'neon-red':  '0 0 20px rgba(239, 68, 68, 0.4), 0 0 40px rgba(239, 68, 68, 0.2)',
        'neon-green':'0 0 20px rgba(57, 255, 20, 0.4), 0 0 40px rgba(57, 255, 20, 0.2)',
        'glass':     '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glass-lg':  '0 25px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
      animation: {
        'pulse-slow':     'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':      'spin 8s linear infinite',
        'float':          'float 6s ease-in-out infinite',
        'glitch':         'glitch 3s ease-in-out infinite',
        'scan-line':      'scanLine 3s linear infinite',
        'matrix':         'matrix 20s linear infinite',
        'aurora':         'aurora 8s ease-in-out infinite',
        'border-beam':    'borderBeam 4s linear infinite',
        'shimmer':        'shimmer 2.5s linear infinite',
        'typing':         'typing 3s steps(30, end) both',
        'blink':          'blink 1s step-end infinite',
        'ping-slow':      'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
        'radar-sweep':    'radarSweep 2s linear infinite',
        'data-stream':    'dataStream 1.5s ease-in-out infinite',
        'threat-pulse':   'threatPulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-20px)' },
        },
        glitch: {
          '0%, 90%, 100%': { transform: 'translate(0)', filter: 'none' },
          '92%': { transform: 'translate(-2px, 1px)', filter: 'hue-rotate(90deg)' },
          '94%': { transform: 'translate(2px, -1px)', filter: 'hue-rotate(-90deg)' },
          '96%': { transform: 'translate(-1px, 2px)', filter: 'invert(0.1)' },
          '98%': { transform: 'translate(1px, -2px)', filter: 'hue-rotate(180deg)' },
        },
        scanLine: {
          '0%':   { top: '-5%', opacity: '1' },
          '100%': { top: '105%', opacity: '0' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':       { backgroundPosition: '100% 50%' },
        },
        borderBeam: {
          '0%':   { '--beam-angle': '0deg' },
          '100%': { '--beam-angle': '360deg' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        typing: {
          from: { width: '0' },
          to:   { width: '100%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
        radarSweep: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        dataStream: {
          '0%':   { transform: 'translateY(100%)', opacity: '0' },
          '50%':  { opacity: '1' },
          '100%': { transform: 'translateY(-100%)', opacity: '0' },
        },
        threatPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(239,68,68,0.4)' },
          '50%':       { boxShadow: '0 0 0 20px rgba(239,68,68,0)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: [
      {
        cybershield: {
          primary:   '#00d4cc',
          secondary: '#bf5af2',
          accent:    '#39ff14',
          neutral:   '#0d1117',
          'base-100': '#080c14',
          info:    '#00d4ff',
          success: '#22d3a7',
          warning: '#f59e0b',
          error:   '#ef4444',
        },
      },
    ],
    darkTheme: 'cybershield',
  },
}
