
export function useRules() {
  const required = (msg = '必須項目です') => (v: unknown) =>
    (v !== null && v !== undefined && String(v).trim() !== '') || msg

  const minNumber = (min: number, msg?: string) => (v: unknown) =>
    (typeof v === 'number' ? v >= min : Number(v) >= min) || (msg ?? `最小値は ${min}`)

  const maxNumber = (max: number, msg?: string) => (v: unknown) =>
    (typeof v === 'number' ? v <= max : Number(v) <= max) || (msg ?? `最大値は ${max}`)

  return { required, minNumber, maxNumber }
}
