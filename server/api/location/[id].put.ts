import { readBody } from 'h3'
import { readJsonFile } from '~/server/utils/readJsonFile'
import { writeJsonFile } from '~/server/utils/writeJsonFile'
import type { LocationRow, LocationUpdatePayload } from '~/types/location/LocationApiTypes'
import { coerceLocationRow } from '~/server/utils/coerce'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) throw createError({ statusCode: 400, statusMessage: 'Missing id' })

  const payload = await readBody<LocationUpdatePayload>(event)
  if (!payload || payload.id !== id) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload or mismatched id' })
  }

  const list = await readJsonFile<any[]>('server', 'json', 'location.json')
  const rows: LocationRow[] = list.map(coerceLocationRow)

  const idx = rows.findIndex(r => r.id === id)
  if (idx === -1) throw createError({ statusCode: 404, statusMessage: 'Not found' })

  rows[idx] = coerceLocationRow(payload)
  await writeJsonFile(rows, 'server', 'json', 'location.json')

  return { status: 200, item: rows[idx] }
})
