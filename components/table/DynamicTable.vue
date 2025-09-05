<template>
  <!-- OUTER WRAPPER -->
  <component :is="outerIs" v-bind="outerAttrs">
    <slot name="header">
      <v-card-title v-if="title" class="text-body-2 font-weight-bold d-flex align-center">
        <slot name="title">{{ title }}</slot>
      </v-card-title>
    </slot>

    <div v-if="$slots['table-actions']" class="px-4 pt-3">
      <slot name="table-actions" />
    </div>

    <!-- INNER WRAPPER -->
    <component :is="innerIs" v-bind="innerAttrs">
      <!-- LOCAL MODE -->
      <v-data-table
        v-if="!serverMode"
        v-model:page="page"
        v-model:items-per-page="itemsPerPage"
        v-model:sort-by="sortBy"
        :headers="headers"
        :items="items"
        :loading="loading"
        :items-per-page-options="perPageOptions"
        :density="density"
        :hide-default-footer="hideFooter"
        show-current-page
      >
        <template #no-data>
          <div class="text-center pa-8 text-grey-darken-1">No data available</div>
        </template>
        <template v-for="(_, name) in $slots" #[name]="slotProps">
          <slot :name="name" v-bind="slotProps" />
        </template>
      </v-data-table>

      <!-- SERVER MODE -->
      <v-data-table-server
        v-else
        v-model:page="page"
        v-model:items-per-page="itemsPerPage"
        v-model:sort-by="sortBy"
        :headers="headers"
        :items="items"
        :items-length="effectiveLength"
        :loading="loading"
        :items-per-page-options="perPageOptions"
        :density="density"
        :hide-default-footer="hideFooter"
        show-current-page
        @update:options="emitUpdateOptions"
      >
        <template #no-data>
          <div class="text-center pa-8 text-grey-darken-1">No data available</div>
        </template>
        <template v-for="(_, name) in $slots" #[name]="slotProps">
          <slot :name="name" v-bind="slotProps" />
        </template>
      </v-data-table-server>
    </component>

    <div v-if="$slots['footer-actions']" class="px-4 pt-2">
      <slot name="footer-actions" />
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { TableHeader, SortItem } from '~/types/table/DynamicTableTypes'

// type RowItem = Record<string, unknown>
type RowItem = unknown

const props = withDefaults(defineProps<{
  title?: string
  headers: TableHeader[]
  items: RowItem[]
  loading?: boolean

  showCount?: boolean
  itemsPerPageOptions?: Array<number | { title: string; value: number }>
  density?: 'default' | 'comfortable' | 'compact'
  hideDefaultFooter?: boolean

  useCard?: boolean
  cardProps?: Record<string, unknown>
  useInnerFrame?: boolean
  innerFrameProps?: Record<string, unknown>

  modelValuePage?: number
  modelValueItemsPerPage?: number
  modelValueSortBy?: SortItem[]

  serverMode?: boolean
  itemsLength?: number
}>(), {
  loading: false,
  showCount: true,
  itemsPerPageOptions: () => [5, 10, 25, 50],
  density: 'compact',
  hideDefaultFooter: false,
  useCard: true,
  useInnerFrame: true,
})

const emit = defineEmits<{
  'update:modelValuePage': [value: number]
  'update:modelValueItemsPerPage': [value: number]
  'update:modelValueSortBy': [value: SortItem[]]
  'update:options': [opts: { page: number; itemsPerPage: number; sortBy: SortItem[] }]
}>()

// v-model bridges (local)
const page = ref(props.modelValuePage ?? 1)
const itemsPerPage = ref(props.modelValueItemsPerPage ?? 10)
const sortBy = ref<SortItem[]>(props.modelValueSortBy ?? [])

// computed props
const perPageOptions = computed(() =>
  props.itemsPerPageOptions.map(opt => (typeof opt === 'number' ? { title: String(opt), value: opt } : opt))
)
const hideFooter = computed(() => props.hideDefaultFooter)

// IMPORTANT: Use tag names for SSR safety (don’t pass component objects)
const outerIs = computed(() => (props.useCard ? 'v-card' : 'div'))
const innerIs = computed(() => (props.useInnerFrame ? 'v-card' : 'div'))

// Bind attrs only when the wrapper is a card; avoid leaking props to <div>
const outerAttrs = computed(() => (props.useCard ? (props.cardProps ?? {}) : {}))
const innerAttrs = computed(() => (props.useInnerFrame ? (props.innerFrameProps ?? {}) : {}))

const effectiveLength = computed(() =>
  props.serverMode ? (props.itemsLength ?? props.items.length ?? 0) : props.items.length
)

// sync child -> parent
watch(page, v => emit('update:modelValuePage', v))
watch(itemsPerPage, v => emit('update:modelValueItemsPerPage', v))
watch(sortBy, v => emit('update:modelValueSortBy', v))

// sync parent -> child
watch(() => props.modelValuePage, v => { if (typeof v === 'number') page.value = v })
watch(() => props.modelValueItemsPerPage, v => { if (typeof v === 'number') itemsPerPage.value = v })
watch(() => props.modelValueSortBy, v => { if (v) sortBy.value = v })

function emitUpdateOptions() {
  emit('update:options', { page: page.value, itemsPerPage: itemsPerPage.value, sortBy: sortBy.value })
}
</script>
