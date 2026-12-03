export default defineAppConfig({
    ui: {
        colors: {
            primary: "violet",
            neutral: "neutral",
        },
        pageFeature: {
            slots: {
                root: "p-6 border border-primary/30 hover:border-primary"
            }
        }
    },
    header: {
        logo: {
            light: '/favicon.png',
            dark: '/favicon.png',
            favicon: '/favicon.png',
        },
    },
    navigation: {
        sub: 'header',
    },
    // variables of the reader's setup, see `useUserEnvironment`
    // they are offered in a panel on pages using them
    userEnvironment: {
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
    },
})
