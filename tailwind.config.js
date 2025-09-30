/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-orange': 'hsl(var(--custom-orange))',
        'background': 'hsl(var(--background))',
        'foreground': 'hsl(var(--foreground))',
      }
    },
  },
  plugins: [],
}
