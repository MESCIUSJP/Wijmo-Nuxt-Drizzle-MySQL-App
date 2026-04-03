// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  ssr: false, 
  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL,
    public: {
      wijmoLicenseKey: process.env.NUXT_PUBLIC_WIJMO_LICENSE_KEY,
    },
  },
  app: {
    head: {
      title: 'Wijmo×Drizzle CRUDサンプル',
      meta: [
        {
          name: 'description',
          content: 'NuxtとDrizzleを使用したWijmoのCRUDアプリケーションサンプルです。',
        },
      ],
      htmlAttrs: {
        lang: 'ja',
      },
    },
  },
})