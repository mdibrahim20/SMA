<template>
  <TableCard :title="title" icon="mdi-account" color="bg-lime">
    <DynamicTable
      :headers="headers"
      :items="items"
      :loading="loading"
      :use-card="true"
      :card-props="{ elevation: 2, class: '' }"
      :use-inner-frame="true"
      :items-per-page-options="[5, 10, 25, 50]"
    />
    <template #below>
      <v-container>
        <v-row align="center" justify="center">
          <v-col cols="auto">
            <v-btn size="small" color="grey-lighten-5" class="mb-2"><b>未出荷ワーカー</b></v-btn>
          </v-col>
        </v-row>
      </v-container>
    </template>
  </TableCard>
</template>

<script setup lang="ts">
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import type { TableHeader } from '~/types/table/DynamicTableTypes'
import type { WorkerInfo } from '~/types/top/TopPageApiTypes'

defineProps<{
  title: string
  headers: TableHeader<WorkerInfo>[]
  items: WorkerInfo[]
  loading: boolean
}>()
</script>
