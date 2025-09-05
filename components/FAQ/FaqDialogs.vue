<template>
  <FormDialog
    v-model="addDialog"
    :model="newRow as any"
    :schema="schemas.add"
    @submit="$emit('add', $event)"
    @cancel="$emit('cancelAdd')"
  />
  <FormDialog
    v-model="editDialog"
    :model="(edited ?? {}) as any"
    :schema="schemas.edit"
    @submit="$emit('edit', $event)"
    @cancel="$emit('cancelEdit')"
  />
</template>

<script setup lang="ts">
import FormDialog from '~/components/form/FormDialog.vue'
import type { FormSchema } from '~/types/forms/FormTypes'

defineProps<{
  addDialog: boolean
  editDialog: boolean
  newRow: Record<string, unknown>
  edited: Record<string, unknown> | null
  schemas: { add: FormSchema; edit: FormSchema }
}>()

defineEmits<{
  (e: 'add', payload: Record<string, unknown>): void
  (e: 'edit', payload: Record<string, unknown>): void
  (e: 'cancelAdd'): void
  (e: 'cancelEdit'): void
}>()
</script>
