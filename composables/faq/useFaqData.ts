import { ref } from 'vue';
import type { FaqRow, FaqListResponse, FaqCreatePayload, FaqUpdatePayload } from '~/types/faq/FaqTypes';

export function useFaqData() {
  const items = ref<FaqRow[]>([]);
  const total = ref(0);
  const loading = ref(false);
  const errorStr = ref('');

  async function fetchList(params: {
    page: number;
    itemsPerPage: number;
    sortKey?: keyof FaqRow | '';
    sortOrder?: 'asc' | 'desc';
    search?: string;
  }) {
    loading.value = true;
    errorStr.value = '';
    try {
      const res = await $fetch<FaqListResponse>('/api/faq', {
        method: 'GET',
        query: params,
      });
      items.value = res.items ?? [];
      total.value = res.total ?? 0;
    } catch (e: any) {
      errorStr.value = e?.message ?? '読み込みに失敗しました';
    } finally {
      loading.value = false;
    }
  }

  async function addRow(payload: FaqCreatePayload) {
    await $fetch('/api/faq', { method: 'POST', body: payload });
  }

  async function updateRow(payload: FaqUpdatePayload) {
    await $fetch(`/api/faq/${payload.id}`, { method: 'PUT', body: payload });
  }

  return { items, total, loading, errorStr, fetchList, addRow, updateRow };
}
