<script setup lang="ts">
import type { Slots } from 'vue'

// Renders a slot passed to the surrounding `::snippet` by the including page.
// Usage inside a snippet: :snippet-slot{name="redirect-uri"}
const props = withDefaults(defineProps<{ name?: string }>(), { name: 'default' })
const slots = inject<Slots>('snippet-slots', {})
const SlotContent = () => slots[props.name]?.()
</script>

<template>
  <SlotContent />
</template>
