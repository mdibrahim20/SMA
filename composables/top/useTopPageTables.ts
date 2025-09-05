// composables/top/useTopPageTables.ts
import { ref } from 'vue'
import type { ApiResponse } from '~/types/common/ApiTypes'
import type { WorkerInfo, LicenseRow, CustomerStat } from '~/types/top/TopPageApiTypes'

export const useTopPageTables = () => {
  const loading = ref(false)
  const errorStr = ref('')

  const workersItems = ref<WorkerInfo[]>([])
  const licenseItems = ref<LicenseRow[]>([])
  const customerItems = ref<CustomerStat[]>([])

  async function fetchWorkers() {
    const res = await $fetch<ApiResponse<{ workerInfo: WorkerInfo[]; summaryTitle: string }>>('/api/worker-info')
    if (res.success && res.data) workersItems.value = res.data.workerInfo
    else throw new Error(res.error || 'Failed to fetch worker info')
  }

  async function fetchLicenses() {
    const res = await $fetch<ApiResponse<{ licenses: LicenseRow[] }>>('/api/licenses')
    if (res.success && res.data) licenseItems.value = res.data.licenses
    else throw new Error(res.error || 'Failed to fetch licenses')
  }

  async function fetchCustomerStats() {
    const res = await $fetch<ApiResponse<{ stats: CustomerStat[] }>>('/api/customer-stats')
    if (res.success && res.data) customerItems.value = res.data.stats
    else throw new Error(res.error || 'Failed to fetch customer stats')
  }

  async function fetchAll() {
    try {
      loading.value = true
      errorStr.value = ''
      await Promise.all([fetchWorkers(), fetchLicenses(), fetchCustomerStats()])
    } catch (e: any) {
      errorStr.value = e?.message ?? 'データ取得に失敗しました'
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    errorStr,
    workersItems,
    licenseItems,
    customerItems,
    fetchAll,
  }
}