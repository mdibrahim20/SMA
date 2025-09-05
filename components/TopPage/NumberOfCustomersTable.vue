<template>
  <TableCard :title="title" icon="mdi-account" color="bg-orange">
    <DynamicTable
      :headers="headers"
      :items="items"
      :loading="loading"
      :use-card="true"
      :card-props="{ elevation: 2, class: '' }"
      :use-inner-frame="true"
      :items-per-page-options="[5, 10, 25, 50]"
    />
  </TableCard>
</template>

<script setup lang="ts">
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import type { TableHeader } from '~/types/table/DynamicTableTypes'
import type { CustomerStat } from '~/types/top/TopPageApiTypes'

defineProps<{
  title: string
  headers: TableHeader<CustomerStat>[]
  items: CustomerStat[]
  loading: boolean
}>()
</script>
