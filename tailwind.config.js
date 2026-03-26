/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        background: 'var(--background)',
        text: 'var(--text)',
        accent: 'var(--accent)',
        'accent-secondary': 'var(--accent-secondary)',
        surface: 'var(--surface)',
        border: 'var(--border)',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      boxShadow: {
        luxury: '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'luxury-hover': '0 20px 40px -10px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(to right, var(--primary), var(--secondary))',
        'gradient-accent': 'linear-gradient(135deg, var(--accent) 0%, #b8906f 100%)',
      }
    },
  },
  plugins: [],
}
