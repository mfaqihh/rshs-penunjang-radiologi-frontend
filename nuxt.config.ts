// https://nuxt.com/docs/api/configuration/nuxt-config
import { FilmPreset } from './app/theme/preset'

const WEIGHT_REGULAR = 400
const WEIGHT_MEDIUM = 500
const WEIGHT_SEMIBOLD = 600
const WEIGHT_BOLD = 700
const FONT_WEIGHTS = [WEIGHT_REGULAR, WEIGHT_MEDIUM, WEIGHT_SEMIBOLD, WEIGHT_BOLD]

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@nuxt/fonts',
    '@nuxtjs/tailwindcss',
    '@primevue/nuxt-module',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  css: ['primeicons/primeicons.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Penunjang Radiologi RSHS',
    },
  },

  // Font di-download saat build lalu disajikan dari server sendiri,
  // jadi tetap tampil di jaringan internal rumah sakit tanpa internet.
  fonts: {
    families: [
      {
        name: 'Atkinson Hyperlegible Next',
        provider: 'google',
        weights: FONT_WEIGHTS,
      },
    ],
  },

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
  },

  runtimeConfig: {
    public: {
      backendUrl: 'http://localhost:4000',
    },
  },

  primevue: {
    options: {
      ripple: true,
      inputVariant: 'filled',
      theme: {
        preset: FilmPreset,
        options: {
          darkModeSelector: '.app-dark',
          // Urutan layer ini membuat utility Tailwind selalu bisa menimpa
          // gaya komponen PrimeVue tanpa perlu `!important`.
          cssLayer: {
            name: 'primevue',
            order: 'tailwind-base, primevue, tailwind-utilities',
          },
        },
      },
    },
  },
})
