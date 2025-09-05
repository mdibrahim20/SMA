// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    'vuetify-nuxt-module',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt'
  ],
  css: ['@mdi/font/css/materialdesignicons.css'],
  typescript: {
    typeCheck: false
  },
  runtimeConfig: {
    cognitoUserPoolClientSecret: process.env.COGNITO_USER_POOL_CLIENT_SECRET,
    public: {
      systemMode: process.env.MODE,
      domain: process.env.DOMAIN,
      cognitoUserPoolClientId: process.env.COGNITO_USER_POOL_CLIENT_ID,
      cognitoDomain: process.env.COGNITO_DOMAIN
    }
  }
})
