import type { ApiResponse } from '~/types/common/ApiTypes'
import type { LicenseRow } from '~/types/top/TopPageApiTypes'
import { readJsonFile } from '~/server/utils/readJsonFile'

interface LicensesFile {
  licenses: LicenseRow[]
}

export default defineEventHandler(async () => {
  try {
    const data = await readJsonFile<LicensesFile>('server', 'json', 'licenses.json')
    const res: ApiResponse<{ licenses: LicenseRow[] }> = { success: true, data: { licenses: data.licenses } }
    return res
  } catch (error: any) {
    return { success: false, error: 'Failed to load licenses', message: error?.message }
  }
})