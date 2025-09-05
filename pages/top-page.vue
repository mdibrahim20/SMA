<template>
  <v-container>
    <v-row>
      <v-col>
        <WorkerInformationTable
          title="ワーカー情報"
          :headers="workersHeaders"
          :items="workersItems"
          :loading="loading"
        />
      </v-col>
    </v-row>

    <v-row>
      <v-col>
        <LicensesTable
          title="ライセンス残日数"
          :headers="licenseHeaders"
          :items="licenseItems"
          :loading="loading"
        />
      </v-col>

      <v-col>
        <NumberOfCustomersTable
          title="顧客数"
          :headers="customerHeaders"
          :items="customerItems"
          :loading="loading"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useTopPageTables } from '~/composables/top/useTopPageTables'
import WorkerInformationTable from '~/components/TopPage/WorkerInformationTable.vue'
import LicensesTable from '~/components/TopPage/LicensesTable.vue'
import NumberOfCustomersTable from '~/components/TopPage/NumberOfCustomersTable.vue'
import type { TableHeader } from '~/types/table/DynamicTableTypes'
import type { WorkerInfo, LicenseRow, CustomerStat } from '~/types/top/TopPageApiTypes'

const { loading, workersItems, licenseItems, customerItems, fetchAll } = useTopPageTables()

// Column config is English keys (data fields) + Japanese titles for UI.
// Sorting enabled by column.
const workersHeaders: TableHeader<WorkerInfo>[] = [
  { title: 'サービス名',       key: 'serviceName',   sortable: true },
  { title: 'ワーカーステータス', key: 'workerStatus',  sortable: true },
  { title: '前回接続有無',     key: 'lastConnection', sortable: true },
  { title: 'ワーカー数',       key: 'workerCount',   sortable: true },
]

const licenseHeaders: TableHeader<LicenseRow>[] = [
  { title: '残り日数', key: 'remainingDays', sortable: true },
  { title: '顧客ID',   key: 'customerId',    sortable: true },
  { title: '顧客名',   key: 'customerName',  sortable: true },
]

const customerHeaders: TableHeader<CustomerStat>[] = [
  { title: '24時間', key: 'last24h', sortable: true },
  { title: '30日',   key: 'last30d', sortable: true },
  { title: '合計',   key: 'total',   sortable: true },
]

onMounted(fetchAll)
</script>