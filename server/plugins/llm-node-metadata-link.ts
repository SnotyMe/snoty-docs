// Adds a "Node Metadata" section linking the raw node JSON after the schema, in the markdown for LLMs only
export default defineNitroPlugin((nitroApp) => {
    nitroApp.hooks.hook("agent-discovery:document", (_event, page) => {
        const index = page.body.value.findIndex(it => it[0] === "node-schema")
        if (index === -1) return

        const type = page.body.value[index][1].type ?? page.path.split("/").pop()
        page.body.value.splice(index + 1, 0,
            ["h2", {}, "Node Metadata"],
            ["p", {}, "Read the JSON below and use it to infer the Input, Settings and Output schemas."],
            ["p", {}, ["a", { href: `/raw/nodes/${type}.json` }, `${type}.json`]],
        )
    })
})
