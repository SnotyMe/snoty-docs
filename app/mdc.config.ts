import type { Element, Text } from "hast"
import { userEnvironmentVariables } from "../shared/userEnvironment"

const names = Object.keys(userEnvironmentVariables)
const PLACEHOLDER = new RegExp(`<(${names.join('|')})>`, 'g')
// a plain word, which every grammar keeps within a single token
const marker = (name: string) => `SNOTYENV${names.indexOf(name)}X`
const MARKER = /SNOTYENV(\d+)X/

/**
 * Turns user environment placeholders in code blocks, like `issuerUrl: <authentik-url>/application/o/snoty/`,
 * into `<user-environment-value name="authentik-url">` components, which show the reader's value (see `useUserEnvironment`).
 *
 * Grammars may split a placeholder into several tokens (e.g. Liquid highlights `<frontend-url>` as an HTML tag).
 * So before highlighting, each placeholder is replaced with a marker that stays within one token,
 * and Shiki's `span` hook, called for every token, then replaces the marker with the component.
 * Only variables from shared/userEnvironment.ts are replaced, other `<...>` (like `<slug>` or HTML tags) stay as-is.
 */
const userEnvironmentTransformer = {
    name: 'user-environment',
    preprocess: (code: string) => code.replace(PLACEHOLDER, (_, name) => marker(name)),
    span(node: Element) {
        const [text] = node.children
        if (node.children.length !== 1 || text?.type !== 'text') return

        // "a SNOTYENV0X b" -> ["a ", "0", " b"]: every odd entry is a variable index
        const parts = text.value.split(MARKER)
        if (parts.length === 1) return

        node.children = parts
            .map((part, i): Text | Element => i % 2
                ? { type: 'element', tagName: 'user-environment-value', properties: { name: names[Number(part)] }, children: [] }
                : { type: 'text', value: part })
            .filter(child => child.type === 'element' || child.value !== '')
    },
}

export default {
    shiki: {
        transformers: [userEnvironmentTransformer],
    },
}
