import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes'
import { FILM_PALETTE } from './film-palette'

/**
 * Preset PrimeVue turunan Aura dengan warna utama "film base".
 * Skala warnanya berasal dari film-palette.ts, sama dengan yang dipakai Tailwind.
 */
export const FilmPreset = definePreset(Aura, {
  semantic: {
    primary: { ...FILM_PALETTE },
    colorScheme: {
      light: {
        primary: {
          color: '{primary.700}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.800}',
          activeColor: '{primary.900}',
        },
        highlight: {
          background: '{primary.50}',
          focusBackground: '{primary.100}',
          color: '{primary.800}',
          focusColor: '{primary.900}',
        },
      },
    },
  },
})
