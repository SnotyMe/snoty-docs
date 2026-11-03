import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
    collections: {
        glossary: defineCollection({
            type: 'page',
            source: 'glossary/**',
        }),
        snippets: defineCollection({
            type: 'page',
            source: 'snippets/**',
        }),
        nodes: defineCollection({
            type: 'data',
            source: 'nodes/**.json',
            schema: z.object({
                type: z.string(),
                metadata: z.object({
                    displayName: z.string(),
                    icon: z.object({
                        name: z.string(),
                        color: z.string().nullable(),
                    }).nullable(),
                    input: z.array(z.any()).nullable(),
                    output: z.array(z.any()).nullable(),
                })
            })
        }),
    }
})
