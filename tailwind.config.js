/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 50% 55%)',
        accent: 'hsl(140 40% 60%)',
        success: 'hsl(140 60% 45%)',
        warning: 'hsl(40 90% 50%)',
        danger: 'hsl(10 80% 60%)',
        surface: 'hsl(210 40% 100%)',
        bg: 'hsl(210 40% 95%)',
        'text-primary': 'hsl(210 50% 10%)',
        'text-secondary': 'hsl(210 50% 30%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'md': '0 6px 12px hsla(0, 0%, 0%, 0.1)',
        'lg': '0 12px 24px hsla(0, 0%, 0%, 0.15)',
      },
    },
  },
  plugins: [],
}