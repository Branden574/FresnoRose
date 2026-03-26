import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Button = forwardRef(({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none hoverable"

  const variants = {
    primary: "bg-gradient-to-br from-accent to-[#b8906f] text-primary border-none hover:shadow-[0_8px_24px_rgba(196,155,124,0.3)] hover:-translate-y-0.5",
    secondary: "bg-secondary text-text hover:bg-primary border border-border",
    outline: "border border-text/30 text-text hover:bg-text/5 hover:border-text/50",
    accent: "bg-accent text-primary hover:bg-accent/80"
  }
  
  const sizes = {
    sm: "h-9 px-4 text-xs tracking-wider uppercase",
    md: "h-11 px-8 text-sm tracking-widest uppercase",
    lg: "h-14 px-10 text-base tracking-widest uppercase"
  }

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
})
Button.displayName = 'Button'

export default Button