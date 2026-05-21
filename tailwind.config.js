/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3fa',
          100: '#dde4f2',
          200: '#c0cee7',
          300: '#94aed7',
          400: '#6387c2',
          500: '#4067a9',
          600: '#2f508d',
          700: '#274174',
          800: '#1b2647', // custom luxury navy dark
          900: '#0e1329', // custom deep dark navy
          950: '#070b19', // customized obsidian navy background
        },
        gold: {
          50: '#fbf9eb',
          100: '#f6f0cd',
          200: '#eddca1',
          300: '#e1bf6c',
          400: '#d7a442',
          500: '#d4af37', // metallic premium gold
          600: '#c5a059', // antique gold
          700: '#aa7c11', // dark luxury gold
          800: '#735118',
          900: '#543b17',
          950: '#30200a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 15px rgba(212, 175, 55, 0.15)',
        'gold-glow-lg': '0 0 25px rgba(212, 175, 55, 0.25)',
        'navy-glow': '0 0 20px rgba(14, 19, 41, 0.8)',
        'glass': '0 8px 32px 0 rgba(3, 7, 18, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
