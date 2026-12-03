
import { useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Sparkles,
} from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import PageIntro from '@/components/ui/PageIntro'
import Reveal from '@/components/ui/Reveal'
import Pagination from '@/components/ui/Pagination'
import { useExperience } from '@/hooks/useExperience'

const PAGE_SIZE = 6

function formatDate(value: string | null) {
  if (!value) return 'Not specified'

  const [year, month, day] = value.split('-').map(Number)

  if (!year || !month || !day) return value

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

export default function ExperiencePage() {
  const [currentPage, setCurrentPage] = useState(1)

  const {
    data: experienceData,
    isLoading,
    isError,
  } = useExperience(currentPage)

  const experiences = experienceData?.results ?? []
  const totalExperiences = experienceData?.count ?? 0

  return (
    <>
      <title>Experience | Radia Mahbub</title>
      <meta
        name="description"
        content="Explore my professional experience, responsibilities, achievements, and growth as a software developer."
      />

      <PageSection className="pt-16 sm:pt-20">
        <PageContainer>
          <Reveal>
            <PageIntro
              eyebrow="Professional journey"
              title={
                <>
                  Experience &
                  <span className="text-brass italic">
                    {' '}Growth.
                  </span>
                </>
              }
              description="A record of the work, responsibilities, and experiences that have contributed to my development as a software professional."
            />
          </Reveal>

          {isLoading ? (
            <div className="flex items-center gap-3 py-20 text-sm text-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              Loading experience...
            </div>
          ) : isError ? (
            <div className="border-l-2 border-ember py-4 pl-5">
              <p className="text-sm text-ember">
                Unable to load experience information. Please try again later.
              </p>
            </div>
          ) : experiences.length > 0 ? (
            <>
              <div className="relative">
                <div className="absolute bottom-4 left-[19px] top-4 hidden w-px bg-gradient-to-b from-brass/70 via-border to-transparent sm:block" />

                <div className="space-y-8">
                  {experiences.map((experience, index) => (
                    <Reveal
                      key={experience.id}
                      delay={Math.min(index * 0.06, 0.3)}
                    >
                      <article className="relative sm:pl-16">
                        <div className="absolute left-[11px] top-8 hidden h-[17px] w-[17px] items-center justify-center rounded-full border border-brass/50 bg-background sm:flex">
                          <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                        </div>

                        <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:border-brass/40 hover:bg-surface sm:p-8">
                          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                          <div className="flex flex-col gap-6">
                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                              <div className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brass/20 bg-brass/10 text-brass">
                                  <BriefcaseBusiness size={21} />
                                </div>

                                <div>
                                  <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
                                    {experience.role}
                                  </h2>

                                  {experience.organization_url ? (
                                    <a
                                      href={experience.organization_url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brass transition-colors hover:text-foreground"
                                    >
                                      {experience.organization}
                                      <ArrowUpRight size={14} />
                                    </a>
                                  ) : (
                                    <p className="mt-2 text-sm font-medium text-brass">
                                      {experience.organization}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-2 sm:justify-end">
                                {experience.is_current && (
                                  <span className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-brass/10 px-3 py-1 text-xs font-medium text-brass">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
                                    Current
                                  </span>
                                )}

                                {experience.is_featured && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted">
                                    <Sparkles size={12} />
                                    Featured
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-3 border-y border-border py-4 text-sm text-muted">
                              <span className="inline-flex items-center gap-2">
                                <CalendarDays size={15} className="text-brass" />
                                {formatDate(experience.start_date)} —{' '}
                                {experience.is_current
                                  ? 'Present'
                                  : formatDate(experience.end_date)}
                              </span>

                              {experience.location && (
                                <span className="inline-flex items-center gap-2">
                                  <MapPin size={15} className="text-brass" />
                                  {experience.location}
                                </span>
                              )}

                              {experience.experience_type_label && (
                                <span className="rounded-full border border-border px-3 py-1 text-xs">
                                  {experience.experience_type_label}
                                </span>
                              )}
                            </div>

                            {experience.description && (
                              <p className="text-sm leading-8 text-muted">
                                {experience.description}
                              </p>
                            )}

                            {experience.responsibility_list?.length > 0 && (
                              <div>
                                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                                  Responsibilities
                                </h3>

                                <ul className="space-y-3">
                                  {experience.responsibility_list.map(
                                    (responsibility, responsibilityIndex) => (
                                      <li
                                        key={responsibilityIndex}
                                        className="flex gap-3 text-sm leading-7 text-muted"
                                      >
                                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-brass/70" />
                                        <span>{responsibility}</span>
                                      </li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            )}

                            {experience.achievement_list?.length > 0 && (
                              <div className="rounded-xl border border-brass/15 bg-brass/5 p-5">
                                <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                                  Key Achievements
                                </h3>

                                <ul className="space-y-3">
                                  {experience.achievement_list.map(
                                    (achievement, achievementIndex) => (
                                      <li
                                        key={achievementIndex}
                                        className="flex gap-3 text-sm leading-7 text-foreground/80"
                                      >
                                        <Sparkles
                                          size={15}
                                          className="mt-1 shrink-0 text-brass"
                                        />
                                        <span>{achievement}</span>
                                      </li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            )}

                            {experience.technologies?.length > 0 && (
                              <div>
                                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                                  Technologies & Tools
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                  {experience.technologies.map(
                                    (technology) => (
                                      <span
                                        key={technology}
                                        className="rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs text-muted transition-colors hover:border-brass/40 hover:text-brass"
                                      >
                                        {technology}
                                      </span>
                                    ),
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Pagination
                currentPage={currentPage}
                totalCount={totalExperiences}
                pageSize={PAGE_SIZE}
                onPageChange={setCurrentPage}
                className="mt-12 border-t border-border pt-8"
              />
            </>
          ) : (
            <div className="rounded-2xl border border-border bg-surface/50 px-6 py-16 text-center">
              <BriefcaseBusiness
                size={28}
                className="mx-auto mb-4 text-brass"
              />

              <h2 className="font-serif text-2xl text-foreground">
                The journey is unfolding
              </h2>

              <p className="mt-3 text-sm text-muted">
                Professional experience will be added here soon.
              </p>
            </div>
          )}
        </PageContainer>
      </PageSection>
    </>
  )
}
