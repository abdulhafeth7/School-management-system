export const colors = ['primary', 'secondary', 'success', 'danger', 'warning'] as const

export type Color = (typeof colors)[number]
