
import { Link } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'

export default function NotFound() {
  return (
    <Section className="flex min-h-[75vh] items-center justify-center">
      <Container className="text-center">
        <SearchX
          size={44}
          strokeWidth={1.2}
          className="mx-auto mb-6 text-brass"
        />

        <p className="text-sm font-medium uppercase tracking-[0.3em] text-brass">
          Error 404
        </p>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
          Lost in space?
        </h1>

        <p className="mx-auto mt-6 max-w-md text-base leading-8 text-muted">
          The page you're looking for doesn't exist or may have
          been moved. Let's get you back on track.
        </p>

        <Link
          to="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-medium text-background transition-all hover:brightness-110"
        >
          <ArrowLeft size={16} />
          Back to homepage
        </Link>
      </Container>
    </Section>
  )
}
