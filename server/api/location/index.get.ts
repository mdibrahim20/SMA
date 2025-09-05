import { getQuery } from 'h3'
import { readJsonFile } from '~/server/utils/readJsonFile'
import type { LocationRow } from '~/types/location/LocationApiTypes'
import { coerceLocationRow } from '~/server/utils/coerce'

export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const page = Number(q.page ?? 1)
  const itemsPerPage = Number(q.itemsPerPage ?? 10)
  const search = String(q.search ?? '')
  const sortKey = String(q.sortKey ?? '')
  const sortOrder = q.sortOrder === 'desc' ? 'desc' : 'asc'

  const raw = await readJsonFile<any[]>('server', 'json', 'location.json')
  let rows: LocationRow[] = raw.map(coerceLocationRow)

  // 🔎 search
  if (search) {
    const lower = search.toLowerCase()
    rows = rows.filter(r => Object.values(r).some(v => String(v).toLowerCase().includes(lower)))
  }

  // ↕ sort
  if (sortKey) {
    rows.sort((a: any, b: any) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      const cmp = typeof av === 'number' && typeof bv === 'number'
        ? av - bv
        : String(av).localeCompare(String(bv))
      return sortOrder === 'desc' ? -cmp : cmp
    })
  }

  // 📄 paginate
  const total = rows.length
  const start = (page - 1) * itemsPerPage
  const items = rows.slice(start, start + itemsPerPage)

  return { items, total }
})
