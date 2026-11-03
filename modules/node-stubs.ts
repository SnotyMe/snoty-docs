import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { defineNuxtModule } from "nuxt/kit"

/**
 * Generates gitignored stub pages (`<type>.md`) for nodes without handwritten (numbered) docs
 */
export default defineNuxtModule({
    setup(_, nuxt) {
        const content = join(nuxt.options.rootDir, "content")

        for (const locale of readdirSync(content)) {
            const docs = join(content, locale, "2.nodes/2.builtin")
            if (!existsSync(docs)) continue

            for (const file of readdirSync(join(content, "nodes"))) {
                const { type, metadata } = JSON.parse(readFileSync(join(content, "nodes", file), "utf8"))
                const stub = join(docs, `${type}.md`)

                if (readdirSync(docs).some(it => new RegExp(`^\\d+\\.${type}\\.md$`).test(it))) continue

                writeFileSync(stub, `---
title: ${JSON.stringify(metadata.displayName)}
stub: true
navigation: false
---

::node-schema
::
`)
            }
        }
    },
})
