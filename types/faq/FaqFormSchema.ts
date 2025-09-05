import type { FormSchema } from '~/types/forms/FormTypes';
import { useRules } from '~/composables/forms/useRules';

export function makeFaqFormSchema(): { add: FormSchema; edit: FormSchema } {
  const { required } = useRules();

  const fields = [
    { key: 'question', label: '質問', type: 'text',     rules: [required()], cols: 12 },
    { key: 'answer',   label: '回答', type: 'textarea', rules: [required()], cols: 12, rows: 4 },
    { key: 'category', label: 'カテゴリ', type: 'text', cols: 6 },
    { key: 'isActive', label: '有効', type: 'switch',   cols: 6 },
  ] as const;

  const base: Omit<FormSchema, 'sections'> = {
    width: 640,
    theme: {
      defaultCols: 12,
      density: 'comfortable',
      variant: 'underlined',
      gapY: 12,
      titleClass: 'text-h6 font-weight-bold',
    },
  };

  return {
    add:  { ...base, title: 'FAQ 新規作成', submitText: '追加',  cancelText: 'キャンセル', sections: [{ fields: [...fields] as any }] },
    edit: { ...base, title: 'FAQ 編集',     submitText: '保存',  cancelText: 'キャンセル', sections: [{ fields: [...fields] as any }] },
  };
}
