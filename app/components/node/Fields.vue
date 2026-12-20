<script setup lang="ts">
export interface SchemaField {
  name: string
  type: string
  displayName: string
  description?: string | null
  details?: {
    schema?: SchemaField[] | null
    elementDetails?: {
      schema?: SchemaField[] | null
    } | null
    values?: { value: string }[]
  } | null
}

defineProps<{
  fields: SchemaField[]
}>()

function nestedSchema(field: SchemaField) {
  return field.details?.schema ?? field.details?.elementDetails?.schema ?? null
}

const getType = (field: SchemaField) => {
  switch (field.type) {
    case "Enum":
      return field.details?.values?.map(it => it.value)?.join(" | ") ?? field.type
    default:
      return field.type
  }
}

const getUi = (field: SchemaField) => {
  switch (field.type) {
    case "Enum":
      return { type: "italic" }
    default:
      return {}
  }
}
</script>

<template>
  <ProseFieldGroup>
    <ProseField
      v-for="field in fields"
      :key="field.name"
      :name="field.displayName"
      :type="getType(field)"
      :description="field.description"
      :ui="getUi(field)"
    >
      <NodeFields
        v-if="nestedSchema(field)?.length"
        :fields="nestedSchema(field)!"
        class="border-l border-default pl-5"
      />
    </ProseField>
  </ProseFieldGroup>
</template>
