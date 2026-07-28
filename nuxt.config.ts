// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['vuetify-nuxt-module', 'nuxt-auth-utils'],
  routeRules: {
    // public, cacheable, no personal data
    '/': { prerender: true },
    '/summary/**': { swr: 3600 },
    // authenticated / admin: rendered client-side, no SSR cookie/cache complexity
    '/app/**': { ssr: false },
    '/admin/**': { ssr: false }
  }
})