
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import { useProject } from '@/hooks/useProjects'

function getStatusLabel(status: string) {
  switch (status) {
    case 'COMPLETED':
      return 'Completed'
    case 'IN_PROGRESS':
      return 'In progress'
    case 'CONCEPT':
      return 'Concept'
    default:
      return status
  }
}

function formatDate(value: string) {
  const [year, month, day] = value.split('-').map(Number)

  if (!year || !month || !day) {
    return value
  }

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function getTimelineEnd(
  completedOn: string | null,
  status: string,
) {
  if (completedOn) {
    return formatDate(completedOn)
  }

  return status === 'IN_PROGRESS' ? 'Present' : 'Not specified'
}

export default function ProjectDetailPage() {
  const { slug = '' } = useParams()

  const {
    data: project,
    isLoading,
    isError,
  } = useProject(slug)

  if (isLoading) {
    return (
      <Section className="pt-24">
        <Container>
          <p className="text-sm text-muted">Loading project...</p>
        </Container>
      </Section>
    )
  }

  if (isError || !project) {
    return (
      <Section className="pt-24">
        <Container>
          <p className="text-sm text-ember">
            Unable to find this project.
          </p>

          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 text-sm text-brass hover:text-ember"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>
        </Container>
      </Section>
    )
  }

  return (
    <>
      <title>{project.title} | Radia Mahbub</title>
      <meta name="description" content={project.summary} />

      <Section className="pt-14! sm:pt-20!">
        <Container>
          <Reveal>
            <Link
              to="/projects"
              className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brass"
            >
              <ArrowLeft size={16} />
              All projects
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-brass">
                {getStatusLabel(project.status)}
              </span>

              {project.is_featured && (
                <span className="text-xs font-medium uppercase tracking-wider text-brass">
                  Featured project
                </span>
              )}
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl">
              {project.title}
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-9 text-muted">
              {project.summary}
            </p>

            {project.cover_image && (
              <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-surface">
                <img
                  src={project.cover_image}
                  alt={project.title}
                  fetchPriority="high"
                  decoding="async"
                  className="max-h-[560px] w-full object-cover"
                />
              </div>
            )}
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_280px] lg:gap-20">
            <div className="space-y-14">
              {project.problem && (
                <Reveal>
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      The challenge
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      The problem
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {project.problem}
                    </p>
                  </section>
                </Reveal>
              )}

              {project.solution && (
                <Reveal>
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      The implementation
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      The solution
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {project.solution}
                    </p>
                  </section>
                </Reveal>
              )}

              {project.feature_list.length > 0 && (
                <Reveal>
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      What it offers
                    </p>

                    <h2 className="mb-6 font-serif text-3xl text-foreground sm:text-4xl">
                      Key features
                    </h2>

                    <ul className="grid gap-4 sm:grid-cols-2">
                      {project.feature_list.map((feature, index) => (
                        <li
                          key={`${index}-${feature}`}
                          className="flex items-start gap-3 rounded-xl border border-border bg-surface/50 p-4"
                        >
                          <span className="mt-0.5 text-sm font-semibold text-brass">
                            {String(index + 1).padStart(2, '0')}
                          </span>

                          <span className="text-sm leading-7 text-muted">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              )}

              {project.outcome && (
                <Reveal>
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      The result
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      Outcome & learning
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {project.outcome}
                    </p>
                  </section>
                </Reveal>
              )}

              {project.images.length > 0 && (
                <Reveal>
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      Visual showcase
                    </p>

                    <h2 className="mb-7 font-serif text-3xl text-foreground sm:text-4xl">
                      Project gallery
                    </h2>

                    <div className="grid gap-6 sm:grid-cols-2">
                      {project.images.map((image) => (
                        <figure
                          key={image.id}
                          className="overflow-hidden rounded-xl border border-border bg-surface"
                        >
                          <img
                            src={image.image}
                            alt={image.alt_text || project.title}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full object-cover"
                          />

                          {image.caption && (
                            <figcaption className="p-4 text-sm text-muted">
                              {image.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  </section>
                </Reveal>
              )}
            </div>

            <aside className="h-fit space-y-8 rounded-2xl border border-border bg-surface/50 p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                  My role
                </p>

                <p className="mt-3 text-sm leading-7 text-foreground">
                  {project.role || 'Software development'}
                </p>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                  Technologies
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {(project.started_on || project.completed_on) && (
                <div className="border-t border-border pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                    Timeline
                  </p>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {project.started_on
                      ? formatDate(project.started_on)
                      : 'Not specified'}
                    {' — '}
                    {getTimelineEnd(
                      project.completed_on,
                      project.status,
                    )}
                  </p>
                </div>
              )}

              {(project.live_url || project.repo_url) && (
                <div className="space-y-3 border-t border-border pt-6">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-brass px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-ember"
                    >
                      Live project
                      <ExternalLink size={16} />
                    </a>
                  )}

                  {project.repo_url && (
                    <a
                      href={project.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-brass hover:text-brass"
                    >
                      Source code
                      <Code2 size={16} />
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}
