export type SortOrder = 'asc' | 'desc'

export interface SortItem<T = any> {
  key: keyof T & string
  order?: SortOrder
}

/** Allow extra UI-only keys like "actions" */
export type TableKey<T, Extra extends string = string> = (keyof T & string) | Extra

export interface TableHeader<T = any, Extra extends string = string> {
  title: string
  key: TableKey<T, Extra>
  sortable?: boolean
  width?: string | number
  align?: 'start' | 'end' | 'center'
}
