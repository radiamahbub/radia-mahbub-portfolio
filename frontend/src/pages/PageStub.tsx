
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'

interface PageStubProps {
  title: string
  description: string
}

export default function PageStub({
  title,
  description,
}: PageStubProps) {
  return (
    <Section className="flex min-h-[70vh] items-center">
      <Container>
        <Reveal>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-brass">
            Radia Mahbub · Portfolio
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-muted">
            {description}
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </Reveal>
      </Container>
    </Section>
  )
}
