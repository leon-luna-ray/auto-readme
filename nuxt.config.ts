import tailwindcss from "@tailwindcss/vite";

const url = 'https://auto-readme.rayluna.app/'
const title = 'Auto-README | AI README Generator'
const description = 'Answer a few questions about your project in a retro terminal and get a README.md file written by AI, ready to download.'
const image = `${url}img/share.png`
const imageAlt = 'A green >_ prompt and the name Auto-README on a black terminal screen'

export default defineNuxtConfig({
  srcDir: '.',
  compatibilityDate: "2026-12-22",
  nitro: {
    preset: "cloudflare_module",
  },
  // devtools: { enabled: true },
  css: ['~/assets/styles/main.css'],
  modules: [
    "@pinia/nuxt",
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'apple-mobile-web-app-title', content: 'Auto-README' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Auto-README' },
        { property: 'og:url', content: url },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: image },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: imageAlt },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'canonical', href: url },
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.json' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Anonymous+Pro:wght@400;700&family=Share+Tech+Mono&family=VT323&display=swap' },
      ],
    },
  },
  routeRules: {
    '/**': {
      headers: {
        'Content-Security-Policy': "base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'",
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
