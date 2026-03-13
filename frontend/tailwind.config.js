/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        surface: '#151C2C',
        surfaceHighlight: '#1F2937',
        primary: '#3B82F6',
        primaryHover: '#2563EB',
        secondary: '#10B981',
        danger: '#EF4444',
        textMain: '#F3F4F6',
        textMuted: '#9CA3AF',
        border: '#374151'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
