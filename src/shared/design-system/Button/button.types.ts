import type { Size, Variant } from '@/shared/design-system/types'

export interface ButtonProps {
  variant?: Variant
  size?: Size

  type?: 'button' | 'submit' | 'reset'

  disabled?: boolean
  loading?: boolean

  block?: boolean
  rounded?: boolean
}
