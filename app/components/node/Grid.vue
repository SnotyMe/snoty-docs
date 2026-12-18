<script setup lang="ts">
import { useFuse } from '@vueuse/integrations/useFuse'
import type { Collections, NodesCollectionItem } from "@nuxt/content"

const { locale, localePath } = useDocusI18n()

const { data: nodes } = await useAsyncData('nodes', () => {
  return queryCollection('nodes')
      .all()
}, { default: () => [] })
const searchQuery = ref("")
const { results: filteredNodes } = useFuse(
    searchQuery,
    nodes,
    {
      fuseOptions: {
        useTokenSearch: true, tokenMatch: "all", keys: ["metadata.displayName"]
      }
    },
)

const { data: documentedNodes } = await useAsyncData(`nodes-documented-${locale.value}`, () => {
  return queryCollection(`docs_${locale.value}` as keyof Collections)
      .where("path", "LIKE", "%/nodes/builtin/%")
      .select("path", "navigation")
      .all()
})

function hasDocs(node: NodesCollectionItem) {
  const allDocumentedNodes = documentedNodes.value
  if (!allDocumentedNodes) return

  // stubs are hidden from the navigation, documented nodes aren't
  return allDocumentedNodes.some(it => it.path.endsWith(`/${node.type}`) && it.navigation !== false)
}

const searchField = useTemplateRef("searchField")
defineShortcuts({
  "/": () => searchField.value?.inputRef?.focus?.()
})
</script>

<template>
  <UInput v-model="searchQuery" ref="searchField" icon="i-lucide-search" placeholder="Search..." class="w-full">
    <template #trailing>
      <UKbd value="/"/>
    </template>
  </UInput>

  <ProseCardGroup>
    <template v-for="{ item: node } of filteredNodes">
      <ProseCard
          :title="node.metadata.displayName"
          :to="localePath(`/nodes/builtin/${node.type}`)"
          :icon="node.metadata.icon"
          :ui="{ title: 'w-full inline-flex items-center gap-2' }"
      >
        <template #title>
          <UIcon
              v-if="node.metadata.icon"
              :name="`i-${node.metadata.icon.name}`"
              :style="`color: ${node.metadata.icon.color}`"
              class="size-5"
          />
          {{ node.metadata.displayName }}
          <UIcon v-if="hasDocs(node)" name="i-lucide-file-text" class="ml-auto"/>
        </template>
      </ProseCard>
    </template>
  </ProseCardGroup>
</template>
