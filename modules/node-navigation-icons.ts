import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { defineNuxtModule } from "nuxt/kit"

/**
 * Adds the Node icon specified in the Metadata to the navigation entry
 * Pages hidden from the navigation (stubs) are skipped, an icon set in the frontmatter takes precedence
 */
export default defineNuxtModule({
    setup(_, nuxt) {
        const nodesDirectory = join(nuxt.options.rootDir, "content/nodes")

        function readNodeIcon(type: string): string | undefined {
            const file = join(nodesDirectory, `${type}.json`)
            if (!existsSync(file)) return
            return JSON.parse(readFileSync(file, "utf8")).metadata?.icon?.name ?? undefined
        }

        nuxt.hook("content:file:afterParse", ({ content, collection }) => {
            if (!collection.name.startsWith("docs")) return

            const type = String(content.path ?? "").match(/\/nodes\/builtin\/([^/]+)$/)?.[1]
            if (!type || content.navigation === false) return

            const navigation = typeof content.navigation === "object" && content.navigation ? content.navigation : {}
            if (navigation.icon) return

            const icon = readNodeIcon(type)
            if (icon) content.navigation = { ...navigation, icon: `i-${icon}` }
        })
    },
})
