import { colors } from './src/tokens/colors.js'
import { typography } from './src/tokens/typography.js'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        neutral: colors.neutral,
        brand: colors.brand,
        surface: colors.surface,
        scrollDark: colors.scrollDark,
      },
      fontFamily: {
        sans: [typography.sans.family],
        display: [typography.display.family],
        mono: [typography.mono.family],
      },
    },
  },
  plugins: [],
}
