<script setup lang="ts">
import type { SchemaField } from "~/components/node/Fields.vue"

defineProps<{
  title: string
  fields?: SchemaField[] | null
}>()
</script>

<template>
  <section>
    <h3 class="mb-3 text-sm font-semibold">{{ title }}</h3>
    <slot>
      <NodeFields v-if="fields?.length" :fields="fields"/>
      <p v-else class="text-sm text-dimmed">None</p>
    </slot>
  </section>
</template>
