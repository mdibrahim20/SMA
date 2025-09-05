import { ref } from 'vue'
import type { LocationRow, LocationCreatePayload, LocationUpdatePayload } from '~/types/location/LocationApiTypes'

export function useLocationData() {
  const items = ref<LocationRow[]>([])
  const total = ref(0)
  const loading = ref(false)
  const errorStr = ref('')

  async function fetchList(params: {
    page: number
    itemsPerPage: number
    sortKey?: keyof LocationRow | ''
    sortOrder?: 'asc' | 'desc'
    search?: string
  }) {
    try {
      loading.value = true
      errorStr.value = ''
      const data = await $fetch<{ items: LocationRow[]; total: number }>('/api/location', {
        method: 'GET',
        query: {
          page: params.page,
          itemsPerPage: params.itemsPerPage,
          sortKey: params.sortKey ?? '',
          sortOrder: params.sortOrder ?? 'asc',
          search: params.search ?? '',
        },
      })
      items.value = data.items
      total.value = data.total
    } catch (e: any) {
      errorStr.value = e?.message ?? '取得に失敗しました'
    } finally {
      loading.value = false
    }
  }

  async function addRow(payload: LocationCreatePayload) {
    await $fetch('/api/location', { method: 'POST', body: payload })
  }

  async function updateRow(payload: LocationUpdatePayload) {
    await $fetch(`/api/location/${payload.id}`, { method: 'PUT', body: payload })
  }

  return {
    items, total, loading, errorStr,
    fetchList, addRow, updateRow,
  }
}
