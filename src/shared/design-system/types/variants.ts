export const variants = [
  'primary',
  'secondary',
  'success',
  'danger',
  'warning',
  'outline',
  'ghost',
] as const

export type Variant = (typeof variants)[number]
