import type { ApiResponse } from '~/types/common/ApiTypes'
import type { CustomerStat } from '~/types/top/TopPageApiTypes'
import { readJsonFile } from '~/server/utils/readJsonFile'

interface CustomerStatsFile {
  stats: CustomerStat[]
}

export default defineEventHandler(async () => {
  try {
    const data = await readJsonFile<CustomerStatsFile>('server', 'json', 'customer-stats.json')
    const res: ApiResponse<{ stats: CustomerStat[] }> = { success: true, data: { stats: data.stats } }
    return res
  } catch (error: any) {
    return { success: false, error: 'Failed to load customer stats', message: error?.message }
  }
})