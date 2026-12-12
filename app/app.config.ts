import { userEnvironmentVariables } from "../shared/userEnvironment"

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
        },
        prose: {
            fieldGroup: {
                base: '*:not-last:pb-0', // removes unexplainable padding
            },
            codeIcon: {
                "docker-compose.yml": "i-simple-icons-docker",
            },
        },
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
    // see shared/userEnvironment.ts
    userEnvironment: userEnvironmentVariables,
})
