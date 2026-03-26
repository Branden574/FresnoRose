import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Card = forwardRef(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn("bg-surface rounded-md border border-border shadow-luxury p-6", className)}
      {...props}
    >
      {children}
    </div>
  )
})
Card.displayName = 'Card'

export default Card