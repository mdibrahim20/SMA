<template>
  <FaqTable
    :headers="faqHeaders"
    :items="items"
    :total="total"
    :loading="loading"
    :page="page"
    :items-per-page="itemsPerPage"
    :sort-by="sortBy"
    @add="openAdd"
    @edit="openEdit"
    @fetch="fetch"
  />

  <FaqDialogs
    :add-dialog="addDialog"
    :edit-dialog="editDialog"
    :new-row="newRow"
    :edited="edited"
    :schemas="schemas"
    @add="onSubmitAdd"
    @edit="onSubmitEdit"
    @cancelAdd="closeAdd"
    @cancelEdit="closeEdit"
  />
</template>


<script setup lang="ts">
import TableCard from '~/components/common/TableCard.vue'
import DynamicTable from '~/components/table/DynamicTable.vue'
import FormDialog from '~/components/form/FormDialog.vue'
import CsvDownloadButton from '~/components/CsvComponent/CsvDownloadButton.vue'
import { faqHeaders } from '~/types/faq/FaqTableHeaders'
import { makeFaqFormSchema } from '~/types/faq/FaqFormSchema'
import { useFaqData } from '~/composables/faq/useFaqData'
import { useFaqUi } from '~/composables/faq/useFaqUi'
import type { FaqRow } from '~/types/faq/FaqTypes'

const { items, total, loading, fetchList, addRow, updateRow } = useFaqData()
const { page, itemsPerPage, sortBy, search, addDialog, editDialog, newRow, edited, openAdd, closeAdd, openEdit, closeEdit } = useFaqUi()
const schemas = makeFaqFormSchema()

async function fetch() {
  const sort = sortBy.value?.[0]
  await fetchList({
    page: page.value,
    itemsPerPage: itemsPerPage.value,
    sortKey: (sort?.key ?? '') as keyof FaqRow | '',
    sortOrder: sort?.order ?? 'asc',
    search: search.value,
  })
}

async function onSubmitAdd(payload: Record<string, unknown>) {
  await addRow(payload as any)
  closeAdd()
  page.value = 1
  fetch()
}
async function onSubmitEdit(payload: Record<string, unknown>) {
  await updateRow(payload as any)
  closeEdit()
  fetch()
}

onMounted(fetch)
</script>
