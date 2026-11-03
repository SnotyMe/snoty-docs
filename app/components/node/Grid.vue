<script setup lang="ts">

import type { Collections, NodesCollectionItem } from "@nuxt/content"

const { locale, localePath } = useDocusI18n()

const { data: nodes } = await useAsyncData('nodes', () => {
  return queryCollection('nodes')
      .all()
})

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
</script>

<template>
  <ProseCardGroup>
    <template v-for="node of nodes">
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
