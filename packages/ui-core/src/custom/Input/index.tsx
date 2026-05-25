// src/custom/Input/index.tsx
// Customize the shadcn Input here. Never edit @/components/ui/input directly.
//
// By default, everything from the base component is re-exported as-is.
// Extend below when you need custom behavior.
export * from '@/components/ui/input'

// ─── Example: add a custom prop ─────────────────────────────────────────────
// import type { ComponentProps } from 'react'
// import { Input as BaseInput } from '@/components/ui/input'
//
// export interface InputProps extends ComponentProps<typeof BaseInput> {
//   loading?: boolean
// }
//
// export function Input({ loading, disabled, children, ...props }: InputProps) {
//   return (
//     <BaseInput disabled={loading || disabled} {...props}>
//       {loading ? '…' : children}
//     </BaseInput>
//   )
// }
