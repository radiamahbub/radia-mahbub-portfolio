
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export default function Card({
  children,
  className,
  hover = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300',
        hover &&
          'hover:-translate-y-1 hover:border-brass/40 hover:shadow-xl hover:shadow-black/10',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
