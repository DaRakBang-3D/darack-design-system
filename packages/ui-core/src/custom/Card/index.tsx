// src/custom/Card/index.tsx
// Customize the shadcn Card here. Never edit @/components/ui/card directly.
//
// By default, everything from the base component is re-exported as-is.
// Extend below when you need custom behavior.
export * from '@/components/ui/card'

// ─── Example: add a custom prop ─────────────────────────────────────────────
// import type { ComponentProps } from 'react'
// import { Card as BaseCard } from '@/components/ui/card'
//
// export interface CardProps extends ComponentProps<typeof BaseCard> {
//   loading?: boolean
// }
//
// export function Card({ loading, disabled, children, ...props }: CardProps) {
//   return (
//     <BaseCard disabled={loading || disabled} {...props}>
//       {loading ? '…' : children}
//     </BaseCard>
//   )
// }
