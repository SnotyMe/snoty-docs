import type { Element, Text } from "hast"

/**
 * Turns user environment placeholders in code blocks, like `issuerUrl: <authentik-url>/application/o/snoty/`,
 * into `<user-environment-value name="authentik-url">` components, which show the reader's value (see `useUserEnvironment`).
 *
 * Shiki calls `span` for every highlighted token. The placeholder has to be within a single token,
 * which is the case for values in YAML, properties files etc.
 * Placeholders that aren't defined in the app config are rendered unchanged (`<slug>` stays `<slug>`).
 */
const userEnvironmentTransformer = {
    name: 'user-environment',
    span(node: Element) {
        const [text] = node.children
        if (node.children.length !== 1 || text?.type !== 'text') return

        // "a <x> b" -> ["a ", "x", " b"]: every odd entry is a variable name
        const parts = text.value.split(/<([a-z][a-z0-9-]*)>/)
        if (parts.length === 1) return

        node.children = parts
            .map((part, i): Text | Element => i % 2
                ? { type: 'element', tagName: 'user-environment-value', properties: { name: part }, children: [] }
                : { type: 'text', value: part })
            .filter(child => child.type === 'element' || child.value !== '')
    },
}

export default {
    shiki: {
        transformers: [userEnvironmentTransformer],
    },
}
