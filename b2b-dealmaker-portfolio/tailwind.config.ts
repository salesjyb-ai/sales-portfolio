import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        trust: {
          navy: '#0F172A',
          slate: '#1E293B',
        },
        action: {
          coral: '#F97316',
        },
        cloud: {
          DEFAULT: '#F8FAFC',
        }
      }
    },
  },
  plugins: [],
}
export default config