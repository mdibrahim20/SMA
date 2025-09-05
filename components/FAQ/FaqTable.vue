<template>
  <TableCard title="FAQ一覧" icon="mdi-help-circle-outline" color="bg-lime">
    <template #title>
      <div class="d-flex align-center justify-space-between w-100">
        <b>FAQ一覧</b>
        <div class="d-flex">
          <CsvDownloadButton
            :data="items"
            :headers="headers"
            filename="faq.csv"
            class="mr-2"
          >
            <v-icon>mdi-download</v-icon>
          </CsvDownloadButton>
          <v-btn color="primary" @click="$emit('add')">
            <v-icon left>mdi-plus</v-icon>
            新規作成
          </v-btn>
        </div>
      </div>
    </template>

    <DynamicTable
      server-mode
      :headers="headers"
      :items="items"
      :items-length="total"
      :loading="loading"
      v-model:page="page"
      v-model:items-per-page="itemsPerPage"
      v-model:sort-by="sortBy"
      :use-card="false"
      :use-inner-frame="false"
      @update:options="$emit('fetch')"
    >
      <template #item.actions="{ item }">
        <v-btn icon variant="text" @click="$emit('edit', item)">
          <v-icon>mdi-pencil</v-icon>
        </v-btn>
      </template>

      <template #item.answer="{ item }">
        <span class="text-truncate d-inline-block" style="max-width: 520px">
          {{ item.answer }}
        </span>
      </template>
    </DynamicTable>
  </TableCard>
</template>

<script setup lang="ts">
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import CsvDownloadButton from '~/components/CsvComponent/CsvDownloadButton.vue'
import type { TableHeader } from '~/types/table/DynamicTableTypes'
import type { FaqRow } from '~/types/faq/FaqTypes'

defineProps<{
  headers: TableHeader<FaqRow>[]
  items: FaqRow[]
  total: number
  loading: boolean
  page: number
  itemsPerPage: number
  sortBy: any[]
}>()

defineEmits<{
  (e: 'add'): void
  (e: 'edit', item: FaqRow): void
  (e: 'fetch'): void
}>()
</script>
