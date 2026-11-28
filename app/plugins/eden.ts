import { edenTreaty } from '@elysiajs/eden'
// import { defineNuxtPlugin, useRuntimeConfig } from 'nuxt/app'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const backendUrl = 'http://localhost:4000' 
  const api = edenTreaty<any>(backendUrl)

  return {
    provide: {
      api
    }
  }
})