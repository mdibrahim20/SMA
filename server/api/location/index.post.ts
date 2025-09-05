import { readBody } from 'h3'
import { readJsonFile } from '~/server/utils/readJsonFile'
import { writeJsonFile } from '~/server/utils/writeJsonFile'
import type { LocationRow, LocationCreatePayload } from '~/types/location/LocationApiTypes'
import { coerceLocationRow } from '~/server/utils/coerce'

export default defineEventHandler(async (event) => {
  const payload = await readBody<LocationCreatePayload>(event)
  if (!payload || typeof payload !== 'object') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload' })
  }

  const list = await readJsonFile<any[]>('server', 'json', 'location.json')
  const rows: LocationRow[] = list.map(coerceLocationRow)

  const nextId = (Math.max(0, ...rows.map(r => Number(r.id) || 0)) + 1).toString()
  const newRow: LocationRow = coerceLocationRow({ id: nextId, ...payload })

  rows.push(newRow)
  await writeJsonFile(rows, 'server', 'json', 'location.json')

  return { status: 201, item: newRow }
})
