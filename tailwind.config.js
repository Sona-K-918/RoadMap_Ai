/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./Frontend/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          950: '#052010',
          900: '#0A3A1A',
          800: '#0F4F24',
          700: '#166534',
          600: '#15803D',
          500: '#16A34A',
          400: '#22C55E',
          300: '#4ADE80',
          200: '#86EFAC',
          100: '#BBF7D0',
          50:  '#F0FDF4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'green-radial': 'radial-gradient(ellipse at top, rgba(34,197,94,0.15) 0%, transparent 60%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'green-lg': '0 0 40px rgba(34,197,94,0.3)',
        'green-sm': '0 0 20px rgba(34,197,94,0.2)',
      },
      borderRadius: {
        '2.5xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
    },
  },
  plugins: [],
};
