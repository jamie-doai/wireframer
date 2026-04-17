import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Replace entire color palette — only grays permitted
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: colors.white,
      black: colors.black,
      gray: colors.gray,
    },
    // System font stack — no Google Fonts
    fontFamily: {
      sans: [
        'system-ui',
        '-apple-system',
        'Segoe UI',
        'Roboto',
        'Helvetica Neue',
        'Arial',
        'sans-serif',
      ],
      mono: ['ui-monospace', 'Consolas', 'monospace'],
    },
    extend: {
      spacing: {
        '45': '11.25rem', // 180px - custom width for sidebar (75% of w-60)
      },
    },
  },
  plugins: [],
} satisfies Config
