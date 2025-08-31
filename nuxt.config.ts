// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    ssr: true,
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    modules: ['@compodium/nuxt', '@nuxt/ui', '@nuxt/fonts'],
    css: ['~/assets/css/main.css', '@/assets/css/base.css', '@/assets/css/card-info-container.css'],
    app: {
        head: {
            title: "Toni's Profiumzüge", // default fallback title
            htmlAttrs: {
                lang: 'de',
            },
            link: [
                {rel: 'icon', type: 'image/x-icon', href: '/favicon-16x16.png'},
            ]
        }
    },
    runtimeConfig: {
        googleApiKey: 'api-key',
        public: {}
    },
    nitro: {
        prerender: {
            crawlLinks: false,
            routes: []
        }
    }
})