<script setup lang="ts">
// Used for all code blocks (see `mdc.components.map` in nuxt.config.ts).
// Code blocks may contain user environment values (see app/mdc.config.ts), so the copy button must copy
// the rendered text instead of the raw source with its `<placeholders>`: without `code`, ProsePre does exactly that.
defineOptions({ inheritAttrs: false })
</script>

<template>
  <ProsePre v-bind="{ ...$attrs, code: undefined }">
    <slot />
  </ProsePre>
</template>
