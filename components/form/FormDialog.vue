<template>
  <v-dialog v-model="open" :max-width="schema.width ?? 640" persistent>
    <v-card v-bind="cardProps">
      <v-card-title :class="schema.theme?.titleClass ?? 'text-subtitle-1 font-weight-bold'">
        {{ schema.title ?? defaultTitle }}
      </v-card-title>

      <v-card-text :class="schema.theme?.contentClass">
        <v-form ref="formRef" v-model="isValid">
          <div v-for="(section, i) in schema.sections" :key="i" class="mb-4">
            <div v-if="section.title" class="text-body-2 font-weight-medium mb-1">
              {{ section.title }}
            </div>
            <div v-if="section.subtitle" class="text-caption text-medium-emphasis mb-2">
              {{ section.subtitle }}
            </div>

            <v-row :style="{ rowGap: (schema.theme?.gapY ?? 12) + 'px' }" dense>
              <FieldRenderer
                v-for="f in visibleFields(section.fields)"
                :key="f.key"
                :field="f"
                :model="localModel"
                :theme="schema.theme"
                @update:model="val => (localModel = val)"
              />
            </v-row>
          </div>
        </v-form>
      </v-card-text>

      <v-card-actions :class="schema.theme?.actionsClass">
        <v-spacer />
        <v-btn variant="text" @click="handleCancel">
          {{ schema.cancelText ?? 'Cancel' }}
        </v-btn>
        <v-btn color="primary" :disabled="!isValid" @click="handleSubmit">
          {{ schema.submitText ?? 'Save' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import FieldRenderer from '~/components/form/FieldRenderer.vue'
import type { FormSchema, FormField } from '~/types/forms/FormTypes'

const props = defineProps<{
  modelValue: boolean
  model: Record<string, unknown>
  schema: FormSchema
  defaultTitle?: string
  cardProps?: Record<string, unknown>
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'submit': [payload: Record<string, unknown>]
  'cancel': []
  'open': []
  'close': []
}>()

const open = ref(props.modelValue)
const isValid = ref(true)
const formRef = ref()

const localModelRef = ref<Record<string, unknown>>({ ...props.model })

let localModel = computed({
  get: () => localModelRef.value,
  set: (v) => { localModelRef.value = v as Record<string, unknown> },
})

watch(() => props.modelValue, (v) => {
  open.value = v
  if (v) {
    localModelRef.value = { ...props.model }
    emit('open')
  } else {
    emit('close')
  }
})

watch(() => props.model, (m) => {
  if (open.value) localModelRef.value = { ...m }
})

// keep v-model working for dialog
watch(open, (v) => emit('update:modelValue', v))

function visibleFields(fields: FormField[]) {
  return fields.filter(f => !f.visibleWhen || f.visibleWhen(localModelRef.value))
}

function handleCancel() {
  open.value = false
  emit('cancel')
}

function handleSubmit() {
  if (!isValid.value) return
  emit('submit', localModelRef.value)
  open.value = false
}
</script>
