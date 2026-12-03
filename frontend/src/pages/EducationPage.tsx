
import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  GraduationCap,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import PageIntro from '@/components/ui/PageIntro'
import Reveal from '@/components/ui/Reveal'
import Pagination from '@/components/ui/Pagination'
import { useEducation, useCertifications } from '@/hooks/useEducation'

const PAGE_SIZE = 6

function formatDate(value: string | null) {
  if (!value) return 'Present'

  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

interface SelectedCertificate {
  title: string
  image: string
}

export default function EducationPage() {
  const [educationPage, setEducationPage] = useState(1)
  const [certificationsPage, setCertificationsPage] = useState(1)

  const {
    data: educationData,
    isLoading: educationLoading,
    isError: educationError,
  } = useEducation(educationPage)

  const {
    data: certificationsData,
    isLoading: certificationsLoading,
    isError: certificationsError,
  } = useCertifications(certificationsPage)

  const education = educationData?.results ?? []
  const certifications = certificationsData?.results ?? []

  const totalEducation = educationData?.count ?? 0
  const totalCertifications = certificationsData?.count ?? 0

  const [selectedCertificate, setSelectedCertificate] =
    useState<SelectedCertificate | null>(null)

  const isLoading = educationLoading || certificationsLoading
  const isError = educationError || certificationsError

  useEffect(() => {
    if (!selectedCertificate) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedCertificate(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedCertificate])

  const preventImageAction = (
    event: React.SyntheticEvent<HTMLImageElement>,
  ) => {
    event.preventDefault()
  }

  return (
    <>
      <title>Education & Learning | Radia Mahbub</title>
      <meta
        name="description"
        content="Explore my academic background, professional learning, and certifications."
      />

      <PageSection className="pt-16 sm:pt-20">
        <PageContainer>
          <Reveal>
            <PageIntro
              eyebrow="Academic journey"
              title={
                <>
                  Education &
                  <span className="text-brass italic">
                    {' '}Learning.
                  </span>
                </>
              }
              description="My academic background, professional learning, and certifications that continue to shape my journey in technology and software engineering."
            />
          </Reveal>

          {isLoading ? (
            <div className="flex items-center gap-3 py-20 text-sm text-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              Loading education and certifications...
            </div>
          ) : isError ? (
            <div className="border-l-2 border-ember py-4 pl-5">
              <p className="text-sm text-ember">
                Unable to load education information. Please try again later.
              </p>
            </div>
          ) : (
            <>
              {/* Academic Background */}
              <div className="mb-20">
                <Reveal>
                  <div className="mb-8 flex items-center gap-4 border-b border-border pb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brass/20 bg-brass/10">
                      <GraduationCap size={22} className="text-brass" />
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-brass">
                        Foundation
                      </p>
                      <h2 className="font-serif text-3xl text-foreground">
                        Academic Background
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        Formal education and academic experience
                      </p>
                    </div>
                  </div>
                </Reveal>

                {education.length > 0 ? (
                  <>
                    <div className="grid gap-5 md:grid-cols-2">
                      {education.map((item, index) => (
                        <Reveal key={item.id} delay={index * 0.08}>
                          <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface sm:p-7">
                            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                            <div className="mb-5 flex items-start justify-between gap-4">
                              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass/10 text-brass">
                                <GraduationCap size={21} />
                              </div>

                              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                                {formatDate(item.start_date)} —{' '}
                                {formatDate(item.end_date)}
                              </span>
                            </div>

                            <h3 className="font-serif text-2xl text-foreground">
                              {item.degree}
                            </h3>

                            <p className="mt-2 text-sm font-medium text-brass">
                              {item.field_of_study}
                            </p>

                            <div className="mt-4 space-y-2 text-sm text-muted">
                              {item.institution_url ? (
                                <a
                                  href={item.institution_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 transition-colors hover:text-brass"
                                >
                                  {item.institution}
                                  <ArrowUpRight size={14} />
                                </a>
                              ) : (
                                <p>{item.institution}</p>
                              )}

                              {item.location && (
                                <p className="flex items-center gap-2">
                                  <MapPin size={14} />
                                  {item.location}
                                </p>
                              )}

                              {item.grade && (
                                <p>
                                  <span className="text-foreground">
                                    Grade:
                                  </span>{' '}
                                  {item.grade}
                                </p>
                              )}
                            </div>

                            {item.description && (
                              <p className="mt-5 border-t border-border pt-4 text-sm leading-7 text-muted">
                                {item.description}
                              </p>
                            )}
                          </article>
                        </Reveal>
                      ))}
                    </div>

                    <Pagination
                      currentPage={educationPage}
                      totalCount={totalEducation}
                      pageSize={PAGE_SIZE}
                      onPageChange={setEducationPage}
                      className="mt-10 border-t border-border pt-8"
                    />
                  </>
                ) : (
                  <p className="rounded-2xl border border-border bg-surface/50 p-8 text-center text-sm text-muted">
                    Academic information will be added soon.
                  </p>
                )}
              </div>

              {/* Certifications */}
              <div>
                <Reveal>
                  <div className="mb-8 flex items-center gap-4 border-b border-border pb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brass/20 bg-brass/10">
                      <Award size={22} className="text-brass" />
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-brass">
                        Continuous learning
                      </p>
                      <h2 className="font-serif text-3xl text-foreground">
                        Certifications
                      </h2>
                      <p className="mt-1 text-sm text-muted">
                        Professional courses, credentials, and achievements
                      </p>
                    </div>
                  </div>
                </Reveal>

                {certifications.length > 0 ? (
                  <>
                    <div className="grid gap-5 md:grid-cols-2">
                      {certifications.map((certification, index) => (
                        <Reveal key={certification.id} delay={index * 0.08}>
                          <article className="group h-full overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface">
                            <div className="p-6 sm:p-7">
                              <div className="mb-5 flex items-start justify-between gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass/10 text-brass">
                                  <Award size={21} />
                                </div>

                                <span className="rounded-full border border-brass/25 bg-brass/10 px-3 py-1 text-xs text-brass">
                                  {certification.validity_status}
                                </span>
                              </div>

                              <h3 className="font-serif text-2xl text-foreground">
                                {certification.title}
                              </h3>

                              <p className="mt-2 text-sm font-medium text-brass">
                                {certification.issuer}
                              </p>

                              <div className="mt-5 space-y-3 text-sm text-muted">
                                <p className="flex items-center gap-2">
                                  <CalendarDays size={15} />
                                  Issued:{' '}
                                  {certification.issued_on
                                    ? formatDate(certification.issued_on)
                                    : 'Not specified'}
                                </p>

                                {certification.expires_on && (
                                  <p className="flex items-center gap-2">
                                    <CalendarDays size={15} />
                                    Expires:{' '}
                                    {formatDate(certification.expires_on)}
                                  </p>
                                )}

                                {certification.credential_id && (
                                  <p className="break-all">
                                    <span className="text-foreground">
                                      Credential ID:
                                    </span>{' '}
                                    {certification.credential_id}
                                  </p>
                                )}
                              </div>

                              {certification.description && (
                                <p className="mt-5 border-t border-border pt-4 text-sm leading-7 text-muted">
                                  {certification.description}
                                </p>
                              )}
                            </div>

                            {certification.certificate_preview && (
                              <div className="select-none border-t border-border p-5">
                                <div className="mb-3 flex items-center gap-2">
                                  <Sparkles
                                    size={15}
                                    className="text-brass"
                                  />
                                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                                    Certificate Preview
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setSelectedCertificate({
                                      title: certification.title,
                                      image: certification.certificate_preview!,
                                    })
                                  }
                                  onContextMenu={(event) =>
                                    event.preventDefault()
                                  }
                                  onDragStart={(event) =>
                                    event.preventDefault()
                                  }
                                  className="group/preview relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-black/5 select-none"
                                  aria-label={`Enlarge ${certification.title} certificate preview`}
                                >
                                  <img
                                    src={certification.certificate_preview}
                                    alt={`${certification.title} certificate`}
                                    loading="lazy"
                                    draggable={false}
                                    onContextMenu={preventImageAction}
                                    onDragStart={preventImageAction}
                                    className="pointer-events-none max-h-64 w-full object-contain select-none"
                                  />

                                  <span className="pointer-events-none absolute bottom-2 right-2 rounded-md border border-white/20 bg-black/55 px-2 py-1 text-[9px] font-medium tracking-[0.12em] text-white/85 shadow-sm">
                                    RADIA MAHBUB
                                  </span>

                                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover/preview:bg-black/35 group-hover/preview:opacity-100">
                                    Click to enlarge
                                  </span>
                                </button>
                              </div>
                            )}
                          </article>
                        </Reveal>
                      ))}
                    </div>

                    <Pagination
                      currentPage={certificationsPage}
                      totalCount={totalCertifications}
                      pageSize={PAGE_SIZE}
                      onPageChange={setCertificationsPage}
                      className="mt-10 border-t border-border pt-8"
                    />
                  </>
                ) : (
                  <p className="rounded-2xl border border-border bg-surface/50 p-8 text-center text-sm text-muted">
                    Certifications will be added soon.
                  </p>
                )}
              </div>
            </>
          )}
        </PageContainer>
      </PageSection>

      {/* Enlarged certificate preview */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm select-none"
          onClick={() => setSelectedCertificate(null)}
          onContextMenu={(event) => event.preventDefault()}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
        >
          <button
            type="button"
            onClick={() => setSelectedCertificate(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close certificate preview"
          >
            <X size={22} />
          </button>

          <div
            className="relative flex max-h-[92vh] max-w-[95vw] flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
            onContextMenu={(event) => event.preventDefault()}
          >
            <p className="text-center text-sm font-medium text-white/80">
              {selectedCertificate.title}
            </p>

            <div className="relative">
              <img
                src={selectedCertificate.image}
                alt={`${selectedCertificate.title} certificate`}
                draggable={false}
                onContextMenu={preventImageAction}
                onDragStart={preventImageAction}
                className="pointer-events-none max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl select-none"
              />

              <span className="pointer-events-none absolute bottom-3 right-3 rounded-md border border-white/20 bg-black/55 px-2 py-1 text-[9px] font-medium tracking-[0.12em] text-white/85 shadow-sm">
                RADIA MAHBUB
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
