<script setup lang="ts">
// Variables are defined in `appConfig.userEnvironment`; `placeholder` can override that definition
const props = defineProps<{
  name: string
  placeholder?: string
}>()
// attributes like `autofocus` belong to the input, not the wrapper
defineOptions({ inheritAttrs: false })

const env = useUserEnvironment()
if (props.placeholder !== undefined) {
  env.define(props.name, { placeholder: props.placeholder })
}
const definition = computed(() => env.definition(props.name))

const model = computed({
  get: () => env.values.value[props.name] ?? '',
  set: (value: string) => env.set(props.name, value),
})

const error = computed(() => model.value ? env.validate(props.name, model.value) : undefined)
</script>

<template>
  <UInput
      v-model.lazy="model"
      :placeholder="definition.placeholder"
      :icon="definition.icon"
      class="w-full max-w-md"
      :ui="{ trailing: 'pe-1' }"
  >
    <template v-if="model" #trailing>
      <UButton
          color="neutral"
          variant="link"
          size="sm"
          icon="i-lucide-x"
          aria-label="Clear"
          @click="model = ''"
      />
    </template>
  </UInput>
  <p v-if="error" class="mt-1 text-xs text-error">{{ error }}</p>
</template>
