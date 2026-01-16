/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        squido: {
          // V2 Deep Space Palette
          bg: '#050510',      // Deep Space Black (Primary BG)
          black: '#0A0A0A',   // Premium Black (Softer than pure black)
          card: '#0F0F18',    // Card Surface
          border: '#1F1F2E',  // Glass Border

          // Legacy mappings (for compatibility)
          950: '#050510',
          900: '#0B101B',

          // Brand Accents
          prime: '#5E5CE6',   // Electric Blue (Primary Action)
          cyan: '#06B6D4',    // Cyan
          pink: '#FF2D55',    // Vibrant Pink
          orange: '#FF9F0A',  // Sunset Orange
          purple: '#BF5AF2',  // Neon Purple

          // Text
          text: {
            process: '#FFFFFF', // High Contrast White
            dim: '#94A3B8',
          }
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-outfit)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'squido-gradient': 'linear-gradient(to right, #7C3AED, #06B6D4)',
        'squido-glow': 'conic-gradient(from 180deg at 50% 50%, #7C3AED 0deg, #06B6D4 180deg, #7C3AED 360deg)',
      },
      boxShadow: {
        'glow-sm': '0 0 20px -5px rgba(124, 58, 237, 0.3)',
        'glow-lg': '0 0 40px -10px rgba(6, 182, 212, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blob': 'blob 7s infinite',
        'shine': 'shine 1.5s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        blob: {
          "0%": {
            transform: "translate(0px, 0px) scale(1)",
          },
          "33%": {
            transform: "translate(30px, -50px) scale(1.1)",
          },
          "66%": {
            transform: "translate(-20px, 20px) scale(0.9)",
          },
          "100%": {
            transform: "translate(0px, 0px) scale(1)",
          },
        },
        shine: {
          "0%": { left: "-100%" },
          "100%": { left: "100%" }
        }
      },
    },
  },
  plugins: [],
}

