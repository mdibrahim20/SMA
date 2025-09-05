import type { LocationRow } from '~/types/location/LocationApiTypes'

export function coerceLocationRow(raw: any): LocationRow {
  return {
    id: String(raw.id ?? ''),
    service: String(raw.service ?? ''),
    status: String(raw.status ?? ''),
    communication: String(raw.communication ?? ''),
    count: Number(raw.count ?? 0),
  }
}
