// src/custom/Button/index.tsx
// Customize the shadcn Button here. Never edit @/components/ui/button directly.
//
// By default, everything from the base component is re-exported as-is.
// Extend below when you need custom behavior.
export * from '@/components/ui/button'

// ─── Example: add a custom prop ─────────────────────────────────────────────
// import type { ComponentProps } from 'react'
// import { Button as BaseButton } from '@/components/ui/button'
//
// export interface ButtonProps extends ComponentProps<typeof BaseButton> {
//   loading?: boolean
// }
//
// export function Button({ loading, disabled, children, ...props }: ButtonProps) {
//   return (
//     <BaseButton disabled={loading || disabled} {...props}>
//       {loading ? '…' : children}
//     </BaseButton>
//   )
// }
