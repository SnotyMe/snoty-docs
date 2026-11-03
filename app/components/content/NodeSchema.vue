<script setup lang="ts">
import type { ContentTocLink } from "@nuxt/ui"

const props = defineProps<{
  type?: string
}>()

const route = useRoute()
const nodeType = computed(() => props.type ?? route.path.replace(/\/$/, '').split('/').pop()!)

const { data: node } = await useAsyncData(`node-data-${nodeType.value}`, () =>
    queryCollection('nodes').where('type', '=', nodeType.value).first()
)

route.meta.toc = [{ id: 'schema', depth: 2, text: 'Schema' }] satisfies ContentTocLink[]
</script>

<template>
  <div v-if="node">
    <ProseH2 id="schema">Schema</ProseH2>
    <div class="grid gap-6 sm:grid-cols-2">
      <NodeFieldsGroup v-if="node.metadata.input || $slots.input" title="Input" :fields="node.metadata.input">
        <slot v-if="$slots.input" name="input" mdc-unwrap="p"/>
      </NodeFieldsGroup>
      <NodeFieldsGroup v-if="node.metadata.output || $slots.output" title="Output" :fields="node.metadata.output">
        <slot v-if="$slots.output" name="output" mdc-unwrap="p"/>
      </NodeFieldsGroup>
    </div>
  </div>
</template>
