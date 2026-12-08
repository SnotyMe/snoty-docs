import { fileURLToPath } from "node:url"
import { locales } from "./shared/i18n"

const isEmbedBuild = process.env.DOCS_EMBED == 'true'

export default defineNuxtConfig({
    extends: ['docus'],
    modules: [
        '@nuxtjs/i18n'
    ],

    i18n: {
        defaultLocale: 'en',
        locales,
    },

    app: {
        baseURL: isEmbedBuild ? '/embed' : '/',
    },

    runtimeConfig: {
        public: {
            embed: isEmbedBuild,
        },
    },

    robots: {
        robotsTxt: !isEmbedBuild,
        disallow: ['/embed'],
    },

    devServer: {
        port: 3005,
    },

    docus: {
        assistant: {
            enabled: false,
        },
    },

    mdc: {
        components: {
            // copies code blocks with user environment values filled in, see UserEnvironmentPre.vue
            map: { pre: 'UserEnvironmentPre' },
        },
    },

    content: {
        build: {
            markdown: {
                highlight: {
                    langs: ["diff", "json", "yaml", "html", "vue", "shell", "batch", "md", "mdc", "liquid"]
                }
            }
        }
    },

    llms: {
        domain: 'https://docs.snoty.me',
    },

    site: {
        url: "https://docs.snoty.me",
        marketingUrl: "https://snoty.me",
    },

    nitro: {
        // raw node metadata, linked in the markdown for LLMs (see `server/plugins/llm-node-metadata-link.ts`)
        publicAssets: [{ baseURL: "/raw/nodes", dir: fileURLToPath(new URL("./content/nodes", import.meta.url)) }],
    },

    routeRules: {
        "/sitemap-nodes": {
            prerender: true,
        },
    },
})
