<script setup lang="ts">
// Shows a value of the reader's environment, e.g.
// :user-environment-value{name="frontend-url"}
// :user-environment-value{name="frontend-url" code}[/auth/callback]  -> `https://mysnoty.me/auth/callback`
//
// Shows `<frontend-url>` until the user entered a value (also in the statically rendered HTML).
// Within code blocks, write `<variable-name>` instead, see app/mdc.config.ts
// Values entered by the user are underlined and can be changed in a popover by clicking them.
import UserEnvironmentForm from "~/components/environment/UserEnvironmentForm.vue";

const props = defineProps<{
  name: string
  /** render as inline code */
  code?: boolean
}>()

const ProseCode = resolveComponent('ProseCode')
const env = useUserEnvironment()
env.trackUsage(props.name)

const resolved = computed(() => env.resolve(props.name))
const definition = computed(() => env.definition(props.name))
</script>

<template>
  <component :is="code ? ProseCode : 'span'"><UPopover
      :content="{ side: 'top' }"
      arrow
  >
    <button
        type="button"
        class="user-environment-value--set cursor-pointer"
        title="From your environment, click to change"
    >{{ resolved.value }}</button>

    <template #content>
      <div class="w-80">
        <UserEnvironmentForm :variables="[definition]"/>
      </div>
    </template>
  </UPopover><slot mdc-unwrap="p" /></component>
</template>
