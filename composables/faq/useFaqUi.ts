import { ref } from 'vue';
import type { SortItem } from '~/types/table/DynamicTableTypes';
import type { FaqRow, FaqCreatePayload } from '~/types/faq/FaqTypes';

export function useFaqUi() {
  const page = ref(1);
  const itemsPerPage = ref(10);
  const sortBy = ref<SortItem[]>([]);
  const search = ref('');

  const addDialog = ref(false);
  const editDialog = ref(false);

  const edited = ref<FaqRow | null>(null);
  const newRow = ref<FaqCreatePayload>({
    question: '',
    answer: '',
    category: '',
    isActive: true,
  });

  function openAdd() { addDialog.value = true; }
  function closeAdd() { addDialog.value = false; }

  function openEdit(row: FaqRow) { edited.value = { ...row }; editDialog.value = true; }
  function closeEdit() { editDialog.value = false; }

  return { page, itemsPerPage, sortBy, search, addDialog, editDialog, newRow, edited, openAdd, closeAdd, openEdit, closeEdit };
}
