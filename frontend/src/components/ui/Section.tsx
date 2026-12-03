
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionProps {
  children: ReactNode
  id?: string
  className?: string
}

export default function Section({
  children,
  id,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative py-20 sm:py-28 lg:py-32', className)}
    >
      {children}
    </section>
  )
}
