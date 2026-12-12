import { readFileSync } from "node:fs"
import { extname, join } from "node:path"
import { defineNuxtModule } from "nuxt/kit"

// an empty code block with `src=<path>` in its info string: ```lang [label] src=path\n```
const INCLUDE = /^( *)(`{3,})([^\n]*?)\s*\bsrc=(\S+)([^\n]*)\n *\2 *$/gm

export default defineNuxtModule({
    setup(_, nuxt) {
        nuxt.hook("content:file:beforeParse", ({ file }) => {
            if (typeof file.body !== "string") return

            file.body = file.body.replace(INCLUDE, (_, indent, fence, before, path, after) => {
                const code = readFileSync(join(nuxt.options.rootDir, path), "utf8").trimEnd()
                let info = `${before}${after}`.trim()
                if (!/^\w/.test(info)) info = `${extname(path).slice(1)} ${info}`.trim() // no language given

                // scan until the closing backtick
                const longest = Math.max(0, ...(code.match(/`{3,}/g) ?? []).map(it => it.length))
                const outer = "`".repeat(Math.max(fence.length, longest + 1))

                return `${indent}${outer}${info}\n${code}\n${indent}${outer}`
            })
        })
    },
})
