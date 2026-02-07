import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'soria': ['Soria', 'serif'],
        'sans': ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config