import type { Config } from 'tailwindcss'
import { FILM_PALETTE, SAFELIGHT } from './app/theme/film-palette'

export default {
  theme: {
    extend: {
      colors: {
        film: { ...FILM_PALETTE },
        lightbox: '#F2F5F8',
        ink: {
          DEFAULT: '#14232F',
          soft: '#4A5B69',
        },
        safelight: SAFELIGHT,
      },
      fontFamily: {
        sans: [
          '"Atkinson Hyperlegible Next"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
    },
  },
} satisfies Partial<Config>
