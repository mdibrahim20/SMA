<template>
  <TableCard :title="title" icon="mdi-desktop-classic" color="bg-lime">
    <DynamicTable
      :headers="headers"
      :items="items"
      :loading="loading"
      :use-card="true"
      :card-props="{ elevation: 2, class: '' }"
      :use-inner-frame="true"
    >
      <template #item.remainingDays="{ item }">
        残り {{ item.remainingDays }}日
      </template>
    </DynamicTable>
  </TableCard>
</template>

<script setup lang="ts">
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import type { TableHeader } from '~/types/table/DynamicTableTypes'
import type { LicenseRow } from '~/types/top/TopPageApiTypes'

defineProps<{
  title: string
  headers: TableHeader<LicenseRow>[]
  items: LicenseRow[]
  loading: boolean
}>()
</script>
