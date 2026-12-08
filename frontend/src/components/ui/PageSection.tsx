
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
        'relative py-16 sm:py-20 lg:py-24',
        className,
      )}
    >
      {children}
    </section>
  )
}
