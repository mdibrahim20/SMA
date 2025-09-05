export interface WorkerInfo {
  serviceName: string
  workerStatus: string
  lastConnection: string
  workerCount: number
}

export interface LicenseRow {
  remainingDays: number
  customerId: number
  customerName: string
}

export interface CustomerStat {
  last24h: number
  last30d: number
  total: number
}