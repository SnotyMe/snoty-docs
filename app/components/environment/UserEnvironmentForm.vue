<script setup lang="ts">
import type { UserEnvironmentDefinition } from "#shared/userEnvironment.ts";

defineProps<{
  variables: UserEnvironmentDefinition[]
}>()

const open = defineModel<boolean | undefined>("open", { default: undefined })
</script>

<template>
  <UCollapsible
    v-model:open="open"
    :default-open="open === undefined"
    :disabled="open === undefined"
    :ui="{
      root: 'group',
      content: 'p-4 border-t border-t-default space-y-2',
    }"
  >
    <div
      class="grid grid-cols-[1vh_auto_1vh] items-center gap-4 px-4 py-3 text-sm font-semibold text-highlighted"
      :class="{ 'cursor-pointer': open != undefined }"
    >
      <UIcon name="i-lucide-sliders-horizontal" class="size-4 text-primary" />
      <span>Your environment</span>
      <UIcon
        v-if="open != undefined"
        name="i-lucide-chevron-down"
        class="group-data-[state=open]:rotate-180 transition-transform duration-200"
      />
    </div>

    <template #content>
      <p class="text-xs text-muted mb-3">
        Fills in your values throughout the docs. Stored in your browser only.
      </p>
      <UFormField
          v-for="variable in variables"
          :key="variable.name"
          :label="variable.label ?? variable.name"
          :description="variable.description"
          size="sm"
      >
        <UserEnvironmentInput :name="variable.name"/>
      </UFormField>
    </template>
  </UCollapsible>
</template>
