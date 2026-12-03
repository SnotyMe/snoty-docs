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

export const userEnvironmentVariables: Record<string, UserEnvironmentDefinition> = {
    'frontend-url': {
        label: 'Frontend URL',
        description: 'Where your users open Snoty in the browser.',
        icon: 'i-lucide-globe',
        placeholder: 'https://snoty.example.com',
        type: 'url',
    },
    'authentik-url': {
        label: 'Authentik URL',
        description: 'Base URL of your Authentik instance.',
        icon: 'i-lucide-shield-check',
        placeholder: 'https://auth.example.com',
        type: 'url',
        // only relevant for Authentik users, who set it via the input in the Authentik snippet
        panel: 'when-set',
    },
}
