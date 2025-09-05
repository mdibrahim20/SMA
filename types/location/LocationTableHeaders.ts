import type { TableHeader } from '../table/DynamicTableTypes'
import type { LocationRow } from './LocationApiTypes'

export const locationHeaders: TableHeader<LocationRow, 'actions'>[] = [
  { title: '編集',           key: 'actions',       align: 'center', sortable: false },
  { title: 'サービス名',     key: 'service',       align: 'start',  sortable: true  },
  { title: 'ワーカーステータス', key: 'status',    align: 'start',  sortable: true  },
  { title: '前日通信有無',     key: 'communication', align: 'start',  sortable: true  },
  { title: 'ワーカー数',       key: 'count',         align: 'end',    sortable: true  },
]
