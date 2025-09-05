// stores/location.ts
import { defineStore } from 'pinia'
import type { LocationRow, LocationCreatePayload, LocationUpdatePayload } from '~/types/location/LocationApiTypes'

export const useLocationStore = defineStore('location', {
  state: () => ({
    items: [] as LocationRow[],
    total: 0,
    loading: false,
    errorStr: '' as string,
  }),
  actions: {
    async fetchList(params: {
      page: number
      itemsPerPage: number
      sortKey?: keyof LocationRow | ''
      sortOrder?: 'asc' | 'desc'
      search?: string
    }) {
      try {
        this.loading = true
        this.errorStr = ''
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
        this.items = data.items
        this.total = data.total
      } catch (e: any) {
        this.errorStr = e?.message ?? '取得に失敗しました'
      } finally {
        this.loading = false
      }
    },

    async addRow(payload: LocationCreatePayload) {
      await $fetch('/api/location', { method: 'POST', body: payload })
    },

    async updateRow(payload: LocationUpdatePayload) {
      await $fetch(`/api/location/${payload.id}`, { method: 'PUT', body: payload })
    },
  },
})
