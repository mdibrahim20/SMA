import type { ApiResponse } from '~/types/common/ApiTypes'
import type { WorkerInfo } from '~/types/top/TopPageApiTypes'
import { readJsonFile } from '~/server/utils/readJsonFile'

interface WorkerInfoFile {
  workerInfo: WorkerInfo[]
  summaryTitle?: string
}

export default defineEventHandler(async () => {
  try {
    const data = await readJsonFile<WorkerInfoFile>('server', 'json', 'worker-info.json')
    const res: ApiResponse<{ workerInfo: WorkerInfo[]; summaryTitle: string }> = {
      success: true,
      data: {
        workerInfo: data.workerInfo,
        summaryTitle: data.summaryTitle ?? ''
      }
    }
    return res
  } catch (error: any) {
    return { success: false, error: 'Failed to load worker info', message: error?.message }
  }
})