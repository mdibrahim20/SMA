import type { LocationRow, LocationCreatePayload } from '~/types/location/LocationApiTypes'

// Type guards
export function isLocationRow(x: unknown): x is LocationRow {
  const o = x as any
  return !!o
    && typeof o === 'object'
    && typeof o.id === 'string'
    && typeof o.service === 'string'
    && typeof o.status === 'string'
    && typeof o.communication === 'string'
    && (typeof o.count === 'number' || typeof o.count === 'string')
}

export function isLocationCreatePayload(x: unknown): x is LocationCreatePayload {
  const o = x as any
  return !!o
    && typeof o === 'object'
    && typeof o.service === 'string'
    && typeof o.status === 'string'
    && typeof o.communication === 'string'
    && (typeof o.count === 'number' || typeof o.count === 'string')
}

// Coercers (normalize count to number)
export function parseLocationRow(x: unknown): LocationRow {
  if (!isLocationRow(x)) throw new Error('Invalid LocationRow payload')
  return {
    id: String((x as any).id ?? ''),
    service: String((x as any).service ?? ''),
    status: String((x as any).status ?? ''),
    communication: String((x as any).communication ?? ''),
    count: Number((x as any).count ?? 0),
  }
}

export function parseLocationCreatePayload(x: unknown): LocationCreatePayload {
  if (!isLocationCreatePayload(x)) throw new Error('Invalid LocationCreatePayload')
  return {
    service: String((x as any).service ?? ''),
    status: String((x as any).status ?? ''),
    communication: String((x as any).communication ?? ''),
    count: Number((x as any).count ?? 0),
  }
}
