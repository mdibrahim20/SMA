// composables/location/useLocationUi.ts
import { ref } from 'vue'
import type { LocationRow, LocationCreatePayload } from '~/types/location/LocationApiTypes'

export const useLocationUi = () => {
  const page = ref(1)
  const itemsPerPage = ref(10)
  const sortBy = ref<{ key: keyof LocationRow; order: 'asc' | 'desc' }[]>([])
  const search = ref('')

  // edit dialog
  const dialog = ref(false)
  const edited = ref<LocationRow | null>(null)

  // add dialog
  const addDialog = ref(false)
  const newRow = ref<LocationCreatePayload>({
    service: '',
    status: '',
    communication: '',
    count: 0,
  })

  function openEdit(item: LocationRow) {
    edited.value = { ...item }
    dialog.value = true
  }
  function closeEdit() {
    dialog.value = false
    edited.value = null
  }

  function openAdd() {
    newRow.value = { service: '', status: '', communication: '', count: 0 }
    addDialog.value = true
  }
  function closeAdd() {
    addDialog.value = false
  }

  return {
    page, itemsPerPage, sortBy, search,
    dialog, edited, openEdit, closeEdit,
    addDialog, newRow, openAdd, closeAdd,
  }
}
