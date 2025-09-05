// composables/table/useDataTable.ts
import { computed, ref, watch } from 'vue'
import type { SortItem } from '~/types/table/DynamicTableTypes'

export interface UseDataTableOptions<T> {
  initialPage?: number
  initialItemsPerPage?: number
  initialSortBy?: SortItem<T>[]
  itemsPerPageOptions?: Array<number | { title: string; value: number }>
}

export function useDataTable<T = any>(opts: UseDataTableOptions<T> = {}) {
  const page = ref<number>(opts.initialPage ?? 1)
  const itemsPerPage = ref<number>(opts.initialItemsPerPage ?? 10)
  const sortBy = ref<SortItem<T>[]>(opts.initialSortBy ?? [])

  const normalizedItemsPerPageOptions = computed(() => {
    const raw = opts.itemsPerPageOptions ?? [5, 10, 25, 50]
    return raw.map((opt) => (typeof opt === 'number' ? { title: String(opt), value: opt } : opt))
  })

  function setFromServerOptions(payload: {
    page?: number
    itemsPerPage?: number
    sortBy?: SortItem<T>[]
  }) {
    if (typeof payload.page === 'number') page.value = payload.page
    if (typeof payload.itemsPerPage === 'number') itemsPerPage.value = payload.itemsPerPage
    if (payload.sortBy) sortBy.value = payload.sortBy
  }

  return {
    page,
    itemsPerPage,
    sortBy,
    normalizedItemsPerPageOptions,
    setFromServerOptions,
  }
}