<template>
  <v-col
    :cols="colSpan"
    :sm="field.colsSm"
    :md="field.colsMd"
    :lg="field.colsLg"
    :xl="field.colsXl"
  >
    <component
      :is="componentTag"
      v-model="localValue"
      class="w-100"
      :class="field.class"
      :label="field.label"
      :placeholder="field.placeholder"
      :hint="field.hint"
      :persistent-hint="field.persistentHint ?? false"
      :clearable="field.clearable ?? true"
      :disabled="field.disabled ?? false"
      :density="field.density ?? theme?.density ?? 'comfortable'"
      :variant="field.variant ?? theme?.variant ?? 'underlined'"
      :rules="field.rules"
      v-bind="mergedProps"
    />
  </v-col>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { FormField, FormTheme } from '~/types/forms/FormTypes'

const props = defineProps<{
  field: FormField
  model: Record<string, unknown>
  theme?: FormTheme
}>()

const emit = defineEmits<{ 'update:model': [value: Record<string, unknown>] }>()

const localValue = computed({
  get: () => props.model[props.field.key],
  set: (val) => emit('update:model', { ...props.model, [props.field.key]: val }),
})

const componentTag = computed(() => {
  switch (props.field.type) {
    case 'textarea':     return 'v-textarea'
    case 'number':       return 'v-text-field'
    case 'select':       return 'v-select'
    case 'autocomplete': return 'v-autocomplete'
    case 'switch':       return 'v-switch'
    case 'checkbox':     return 'v-checkbox'
    case 'date':         return 'v-text-field'
    case 'time':         return 'v-text-field'
    case 'chips':        return 'v-combobox'
    case 'password':     return 'v-text-field'
    default:             return 'v-text-field'
  }
})

const extraProps = computed<Record<string, any>>(() => {
  const f = props.field as any
  switch (props.field.type) {
    case 'number':       return { type: 'number', min: f.min, max: f.max, step: f.step }
    case 'select':
    case 'autocomplete': return { items: f.options ?? [], itemTitle: 'label', itemValue: 'value', multiple: f.multiple ?? false }
    case 'textarea':     return { rows: f.rows ?? 3, autoGrow: f.autoGrow ?? true }
    case 'password':     return { type: 'password' }
    case 'date':         return { type: 'date' }
    case 'time':         return { type: 'time' }
    case 'chips':        return { multiple: true, chips: true }
    default:             return {}
  }
})

const mergedProps = computed(() => ({
  ...extraProps.value,
  ...(props.field.inputProps ?? {}),
}))

const colSpan = computed(() => {
  if (props.field.block) return 12
  return props.field.cols ?? props.theme?.defaultCols ?? 12
})
</script>
