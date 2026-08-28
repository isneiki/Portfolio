// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@nuxt/image", "@nuxt/fonts"],
  css: ["~/assets/css/main.css"],

  tailwindcss: {
    config: {
      theme: {
        extend: {
          fontFamily: {
            hand: ["Caveat", "sans-serif"],
            display: ["Poppins", "sans-serif"],
          },
        },
      },
    },
  },
});
