
import type { ReactNode } from 'react'

interface PageIntroProps {
  eyebrow: string
  title: ReactNode
  description: string
}

export default function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <header className="relative mb-16 max-w-4xl sm:mb-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-px w-8 bg-brass" />
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-brass">
          {eyebrow}
        </p>
      </div>

      <h1 className="font-serif text-5xl font-normal leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
        {title}
      </h1>

      <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">
        {description}
      </p>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-brass/50 via-border to-transparent" />
    </header>
  )
}
