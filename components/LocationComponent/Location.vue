<template>
  <TableCard title="ロケーション一覧" icon="mdi-account-details" color="bg-lime">
    <template #title>
      <div class="d-flex align-center justify-space-between w-100">
        <b>ロケーション一覧</b>
        <div class="d-flex">
          <CsvDownloadButton
            :data="items"
            :headers="headers"
            filename="locations.csv"
            class="mr-2"
          >
            <v-icon>mdi-download</v-icon>
          </CsvDownloadButton>
          <v-btn style="background-color:#cddc39">
            <v-icon>mdi-clock-time-four</v-icon>
          </v-btn>
        </div>
      </div>
    </template>

    <!-- Search -->
    <v-container class="mt-4">
      <v-row>
        <v-col class="flex-grow-1">
          <v-text-field
            v-model="search"
            label="Search"
            variant="underlined"
            append-inner-icon="mdi-magnify"
            hide-details
            density="comfortable"
            clearable
            @update:model-value="fetch"
          />
        </v-col>
      </v-row>
    </v-container>

    <!-- Add -->
    <v-container class="pt-0">
      <v-row justify="end">
        <v-col cols="auto">
          <v-btn color="red" dark rounded="xl" @click="openAdd">
            <v-icon left>mdi-plus-circle</v-icon>
            データ追加
          </v-btn>
        </v-col>
      </v-row>
    </v-container>

    <!-- Server-mode table -->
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
      @update:options="onUpdateOptions"
    >
      <template #item.actions="{ item }">
        <v-btn variant="text" icon @click="openEdit(item)">
          <v-icon>mdi-pencil</v-icon>
        </v-btn>
      </template>
    </DynamicTable>

    <!-- Edit -->
    <FormDialog
      v-model="dialog"
      :model="(edited ?? {}) as Record<string, unknown>"
      :schema="schemas.edit"
      default-title="Modify Data"
      @submit="onSubmitEdit"
      @cancel="closeEdit"
    />

    <!-- Add -->
    <FormDialog
      v-model="addDialog"
      :model="(newRow as unknown as Record<string, unknown>)"
      :schema="schemas.add"
      default-title="Add New Worker"
      @submit="onSubmitAdd"
      @cancel="closeAdd"
    />
  </TableCard>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import CsvDownloadButton from '~/components/CsvComponent/CsvDownloadButton.vue'
import FormDialog from '~/components/form/FormDialog.vue'

import { useLocationData } from '~/composables/location/useLocationData'
import { useLocationUi } from '~/composables/location/useLocationUi'
import { makeLocationFormSchema } from '~/types/location/LocationFormSchema'
import { parseLocationRow, parseLocationCreatePayload } from '~/types/utils/location/parseLocation' // ✅ correct path

import type { LocationRow } from '~/types/location/LocationApiTypes'
import { locationHeaders as headers } from '~/types/location/LocationTableHeaders'

const { items, total, loading, fetchList, addRow, updateRow } = useLocationData()
const {
  page, itemsPerPage, sortBy, search,
  dialog, edited, openEdit, closeEdit,
  addDialog, newRow, openAdd, closeAdd,
} = useLocationUi()

const schemas = makeLocationFormSchema()

async function fetch() {
  const sort = sortBy.value?.[0]
  await fetchList({
    page: page.value,
    itemsPerPage: itemsPerPage.value,
    sortKey: (sort?.key ?? '') as keyof LocationRow | '',
    sortOrder: sort?.order ?? 'asc',
    search: search.value,
  })
}

// 🔧 Use the payload to keep refs in sync, then fetch
function onUpdateOptions(opts: { page: number; itemsPerPage: number; sortBy: any[] }) {
  page.value = opts.page
  itemsPerPage.value = opts.itemsPerPage
  sortBy.value = opts.sortBy
  fetch()
}

async function onSubmitEdit(payload: unknown) {
  const row = parseLocationRow(payload)
  await updateRow(row)
  closeEdit()
  fetch()
}

async function onSubmitAdd(payload: unknown) {
  const create = parseLocationCreatePayload(payload)
  await addRow(create)
  closeAdd()
  page.value = 1
  fetch()
}

onMounted(fetch)
</script>
