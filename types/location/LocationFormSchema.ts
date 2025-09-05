// types/location/LocationFormSchema.ts
import type { FormSchema } from '~/types/forms/FormTypes'
import { useRules } from '~/composables/forms/useRules'

export function makeLocationFormSchema(): { add: FormSchema; edit: FormSchema } {
  const { required, minNumber } = useRules()

  const commonFields = [
    { key: 'service',       label: 'Service',       type: 'text',     rules: [required()], cols: 12 },
    { key: 'status',        label: 'Status',        type: 'text',     rules: [required()], cols: 12 },
    { key: 'communication', label: 'Communication', type: 'select',   cols: 12,
      options: [
        { label: '有り', value: '有り' },
        { label: '無し', value: '無し' },
        { label: 'internet', value: 'internet' },
        { label: 'none', value: 'none' },
        { label: '空', value: '' },
      ],
    },
    { key: 'count',         label: 'Count',         type: 'number',   rules: [required(), minNumber(0)], cols: 12 },
  ] as const

  const theme = {
    defaultCols: 12,                 
    density: 'comfortable',
    variant: 'underlined',
    gapY: 12,
    titleClass: 'text-h6 font-weight-bold text-left',
    contentClass: 'pt-2',
    actionsClass: 'px-4 pb-4',
  } as const

  const base: Omit<FormSchema, 'sections'> = {
    width: 520,
    theme,
  }

  return {
    add:  { ...base, title: 'Add New Worker',  submitText: 'Add',  cancelText: 'Cancel',
            sections: [{ fields: [...commonFields] as any }] },
    edit: { ...base, title: 'Modify Data',     submitText: 'Save', cancelText: 'Cancel',
            sections: [{ fields: [...commonFields] as any }] },
  }
}
