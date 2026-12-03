<script setup lang="ts">
import type { Slots } from "vue";

const props = defineProps<{ name: string }>()
const { data: snippet } = await useAsyncData(`snippet-${props.name}`, () =>
    queryCollection('snippets').path(`/snippets/${props.name}`).first()
)

// expose the slots passed by the including page to `:snippet-slot` inside the snippet
provide<Slots>('snippet-slots', useSlots())
</script>

<template>
  <ContentRenderer v-if="snippet" :value="snippet" />
</template>
