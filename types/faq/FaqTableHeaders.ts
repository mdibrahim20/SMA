import type { TableHeader } from '~/types/table/DynamicTableTypes';
import type { FaqRow } from './FaqTypes';

export const faqHeaders: TableHeader<FaqRow>[] = [
  { title: '編集',     key: 'actions',  sortable: false },
  { title: '質問',     key: 'question', sortable: true  },
  { title: '回答',     key: 'answer',   sortable: false },
  { title: 'カテゴリ', key: 'category', sortable: true  },
  { title: '有効',     key: 'isActive', sortable: true  },
];
