import { useLocalStorage } from '@vueuse/core'

export const USER_ENVIRONMENT_STORAGE_KEY = 'snoty-docs:user-environment'

export interface UserEnvironmentDefinition {
    label?: string
    description?: string
    icon?: string
    placeholder?: string
    /**
     * When to offer the variable in the "Your environment" panel (only on pages using it):
     * - `always` (default)
     * - `when-set`: only once the user entered a value, e.g. via an inline `UserEnvironmentInput`.
     * Use it for variables only some readers need, like the URL of a specific identity provider.
     */
    panel?: 'always' | 'when-set'
    type?: 'url'
}

/**
 * Variables describing the reader's own setup (e.g. their frontend URL), used to personalize the docs.
 *
 * - `values`: what the user entered, persisted to local storage
 * - definitions: label, placeholder etc. from `appConfig.userEnvironment`, optionally overridden by inline `UserEnvironmentInput`s
 * - `used`: variables shown on the current page, so the panel only offers relevant inputs
 */
export function useUserEnvironment() {
    const appConfig = useAppConfig()
    // `initOnMounted`: the server can't know the stored values, so they're only read once the calling component is mounted.
    // Before that, the generic `<variable-name>` placeholders are rendered, which keeps hydration consistent.
    const values = useLocalStorage<Record<string, string>>(USER_ENVIRONMENT_STORAGE_KEY, {}, { initOnMounted: true, writeDefaults: false })
    const overrides = useState<Record<string, UserEnvironmentDefinition>>('user-environment-overrides', () => ({}))
    const used = useState<Record<string, number>>('user-environment-used', () => ({}))

    const configured = computed(() => (appConfig.userEnvironment ?? {}) as Record<string, UserEnvironmentDefinition>)

    function definition(name: string): UserEnvironmentDefinition & { name: string } {
        return { name, ...configured.value[name], ...overrides.value[name] }
    }

    function define(name: string, definition: UserEnvironmentDefinition) {
        // drop undefined props so they don't shadow the app config
        overrides.value[name] = Object.fromEntries(Object.entries(definition).filter(([, v]) => v !== undefined))
    }

    function validate(name: string, value: string): string | undefined {
        let envDefinition = definition(name);
        switch (envDefinition.type) {
            case 'url':
                let url: URL | undefined
                try {
                    url = new URL(value)
                } catch {
                }
                if (url?.protocol !== 'http:' && url?.protocol !== 'https:') {
                    return 'Enter a full URL, including http:// or https://'
                }
                break;
        }
    }

    function set(name: string, value: string | undefined) {
        if (value === undefined || value.trim() === '') {
            const { [name]: _, ...rest } = values.value
            values.value = rest
        } else {
            // values are usually URLs followed by a path in the docs (`<frontend-url>/auth/callback`)
            values.value = { ...values.value, [name]: value.trim().replace(/\/+$/, '') }
        }
    }

    /** The value entered by the user, or the generic `<variable-name>` placeholder if there is none. */
    function resolve(name: string) {
        const userValue = values.value[name]
        return {
            value: userValue ?? `<${name}>`,
            isUserValue: userValue !== undefined,
        }
    }

    /** Marks a variable as used by the current page while the calling component is mounted. */
    function trackUsage(name: string) {
        onMounted(() => used.value[name] = (used.value[name] ?? 0) + 1)
        onBeforeUnmount(() => used.value[name] = (used.value[name] ?? 1) - 1)
    }

    const usedNames = computed(() => Object.keys(used.value).filter(name => used.value[name]! > 0))
    /** names of all variables defined in the app config */
    const names = computed(() => Object.keys(configured.value))

    return { values, names, definition, define, validate, set, resolve, trackUsage, usedNames }
}
