import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(({ className, label, error, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-sm font-medium text-text/80">{label}</label>}
      <input
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-md border border-border bg-secondary px-4 py-2 text-sm text-text transition-colors duration-300",
          "focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "placeholder:text-text/30",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
})
Input.displayName = 'Input'

export default Input