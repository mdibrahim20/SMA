<template>
  <v-btn color="#FAF9F6" class="mb-4" @click="handleClick">
    <slot>Download CSV</slot>
  </v-btn>
</template>

<script setup lang="ts">
import type { TableHeader } from '../../types/table/DynamicTableTypes'

const props = defineProps<{
  data: any[];
  headers: TableHeader[];
  filename?: string;
}>()

function jsonToCSV(json: any[], headers: TableHeader[]) {
  if (!json.length) return ''

  const filtered = headers.filter(h => h.key && h.key !== 'actions')
  const keys = filtered.map(h => h.key)
  const headerRow = filtered.map(h => String(h.title)).join(',')

  const rows = json.map(row => {
    const values = keys.map((k) => {
      const val = row[k as string] ?? ''
      const escaped = String(val).replace(/"/g, '""')
      return `"${escaped}"`
    })
    return values.join(',')
  })

  return [headerRow, ...rows].join('\n')
}

function downloadCSV(csv: string, filename = 'data.csv') {
  if (!csv) {
    alert('No data available for download.')
    return
  }
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.setAttribute('download', filename)
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function handleClick() {
  const csv = jsonToCSV(props.data, props.headers)
  downloadCSV(csv, props.filename ?? 'locations.csv')
}
</script>
