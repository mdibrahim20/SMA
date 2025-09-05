// types/forms/FormTypes.ts
export type FieldType =
  | 'text' | 'textarea' | 'number' | 'select' | 'autocomplete'
  | 'switch' | 'checkbox' | 'date' | 'time' | 'chips' | 'password';

export type VInputVariant =
  | 'underlined' | 'outlined' | 'filled'
  | 'solo' | 'solo-filled' | 'plain';

export interface SelectOption {
  label: string;
  value: string | number | boolean | null;
}

export type RuleFn = (val: unknown) => true | string;
export type VisibleWhenFn<T = Record<string, unknown>> = (model: T) => boolean;

export interface FormTheme {
  density?: 'default' | 'comfortable' | 'compact';
  variant?: VInputVariant;
  gapY?: number;
  defaultCols?: number;     // 12 = full width by default
  titleClass?: string;
  contentClass?: string;
  actionsClass?: string;
}

export interface BaseField<T = Record<string, unknown>> {
  key: keyof T & string;
  label: string;
  type: FieldType;

  // visuals/behavior
  placeholder?: string;
  hint?: string;
  persistentHint?: boolean;
  clearable?: boolean;
  disabled?: boolean;
  required?: boolean;
  density?: 'default' | 'comfortable' | 'compact';
  variant?: VInputVariant;

  // validation
  rules?: RuleFn[];

  // layout
  cols?: number; colsSm?: number; colsMd?: number; colsLg?: number; colsXl?: number;
  block?: boolean;         // force 12 cols
  class?: string;          // extra CSS class for the input itself

  // conditional visibility
  visibleWhen?: VisibleWhenFn<T>;

  // pass-through Vuetify props
  inputProps?: Record<string, any>;
}

export interface NumberField<T = Record<string, unknown>> extends BaseField<T> {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
}

export interface SelectField<T = Record<string, unknown>> extends BaseField<T> {
  type: 'select' | 'autocomplete';
  options: SelectOption[];
  multiple?: boolean;
}

export interface TextareaField<T = Record<string, unknown>> extends BaseField<T> {
  type: 'textarea';
  rows?: number;
  autoGrow?: boolean;
}

export type FormField<T = Record<string, unknown>> =
  | BaseField<T>
  | NumberField<T>
  | SelectField<T>
  | TextareaField<T>;

export interface FormSection<T = Record<string, unknown>> {
  title?: string;
  subtitle?: string;
  fields: FormField<T>[];
}

export interface FormSchema<T = Record<string, unknown>> {
  title?: string;
  submitText?: string;
  cancelText?: string;
  width?: number | string;
  theme?: FormTheme;                 // <-- important
  sections: FormSection<T>[];
}
