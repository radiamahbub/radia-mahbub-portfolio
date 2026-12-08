
import { useState } from 'react'
import { ArrowUpRight, ExternalLink, Code2 } from 'lucide-react'
import { Link } from 'react-router-dom'

import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Pagination from '@/components/ui/Pagination'
import { useProjects } from '@/hooks/useProjects'

const PAGE_SIZE = 6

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

export default function ProjectsPage() {
  const [currentPage, setCurrentPage] = useState(1)

  const {
    data: projectsData,
    isLoading,
    isError,
  } = useProjects(currentPage)

  const projects = projectsData?.results ?? []
  const totalProjects = projectsData?.count ?? 0

  return (
    <>
      <title>Projects & Case Studies | Radia Mahbub</title>
      <meta
        name="description"
        content="Explore software projects, engineering decisions, technical challenges, and case studies by Radia Mahbub."
      />

      <Section className="pt-14! sm:pt-20!">
        <Container>
          <Reveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-brass">
              Selected work
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl">
              Ideas turned into
              <span className="font-serif font-normal italic text-brass">
                {' '}working software.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-muted">
              A collection of projects, practical experiments, and
              engineering experiences. Each project represents a problem
              explored and a solution built through code.
            </p>
          </Reveal>

          {isLoading && (
            <p className="mt-16 text-sm text-muted">
              Loading projects...
            </p>
          )}

          {isError && (
            <p className="mt-16 text-sm text-ember">
              Unable to load projects. Please try again later.
            </p>
          )}

          {!isLoading && !isError && projects.length === 0 && (
            <div className="mt-16 rounded-2xl border border-border bg-surface p-8">
              <p className="text-muted">
                No published projects are available yet.
              </p>
            </div>
          )}

          {!isLoading && !isError && projects.length > 0 && (
            <>
              <div className="mt-16 grid gap-8 lg:grid-cols-2">
                {projects.map((project, index) => (
                  <Reveal key={project.id}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:bg-surface">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="relative block overflow-hidden bg-surface"
                      >
                        {project.cover_image ? (
                          <img
                            src={project.cover_image}
                            alt={project.title}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex aspect-[16/10] items-center justify-center">
                            <span className="font-serif text-5xl text-brass/70">
                              {String(
                                (currentPage - 1) * PAGE_SIZE + index + 1,
                              ).padStart(2, '0')}
                            </span>
                          </div>
                        )}

                        <span className="absolute right-4 top-4 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-brass backdrop-blur">
                          {getStatusLabel(project.status)}
                        </span>
                      </Link>

                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                          <h2 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-brass">
                            {project.title}
                          </h2>

                          {project.is_featured && (
                            <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-brass">
                              Featured
                            </span>
                          )}
                        </div>

                        <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                          {project.summary}
                        </p>

                        {project.technologies.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-ember"
                          >
                            Explore case study
                            <ArrowUpRight size={16} />
                          </Link>

                          <div className="flex items-center gap-4">
                            {project.live_url && (
                              <a
                                href={project.live_url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Visit ${project.title} live website`}
                                className="text-muted transition-colors hover:text-brass"
                              >
                                <ExternalLink size={17} />
                              </a>
                            )}

                            {project.repo_url && (
                              <a
                                href={project.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`View ${project.title} source code`}
                                className="text-muted transition-colors hover:text-brass"
                              >
                                <Code2 size={17} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalCount={totalProjects}
                pageSize={PAGE_SIZE}
                onPageChange={setCurrentPage}
                className="mt-16 border-t border-border pt-8"
              />
            </>
          )}
        </Container>
      </Section>
    </>
  )
}
