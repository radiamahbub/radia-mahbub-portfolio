
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface PageSectionProps {
  children: ReactNode
  id?: string
  className?: string
}

export default function PageSection({
  children,
  id,
  className,
}: PageSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-20 sm:py-24 lg:py-28',
        className,
      )}
    >
      {children}
    </section>
  )
}
