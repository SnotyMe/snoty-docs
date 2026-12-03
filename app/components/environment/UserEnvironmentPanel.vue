<script setup lang="ts">
// Floating panel in the bottom right to configure the user environment variables used on the current page.
// Only shown on wide screens, where it doesn't cover the content.
import UserEnvironmentForm from "~/components/environment/UserEnvironmentForm.vue";
import { useStorage } from "@vueuse/core";

const env = useUserEnvironment()

const OPEN_KEY = `${USER_ENVIRONMENT_STORAGE_KEY}:open`
const open = useStorage(OPEN_KEY, true)

// in app config order; placeholders in code blocks that aren't variables (e.g. `<slug>`) register themselves too
const variables = computed(() => env.names.value
    .filter(name => env.usedNames.value.includes(name))
    .map(env.definition)
    .filter(variable => variable.panel !== 'when-set' || env.values.value[variable.name] !== undefined))
</script>

<template>
  <Teleport to="body">
    <aside
        v-if="variables.length"
        class="hidden lg:block fixed bottom-4 right-4 z-40 w-80 rounded-lg border border-default bg-default/90 backdrop-blur shadow-lg"
        aria-label="Your environment"
    >
      <UserEnvironmentForm v-model:open="open" :variables="variables"/>
    </aside>
  </Teleport>
</template>
