import type { ButtonProps } from './button.types'

export const DEFAULT_BUTTON_PROPS: Required<
  Pick<ButtonProps, 'variant' | 'size' | 'type' | 'disabled' | 'loading' | 'block' | 'rounded'>
> = {
  variant: 'primary',
  size: 'md',
  type: 'button',

  disabled: false,
  loading: false,

  block: false,
  rounded: false,
}
