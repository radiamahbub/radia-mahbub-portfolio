
import {
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import SectionReveal from '@/components/ui/SectionReveal'
import { useProfile } from '@/hooks/useProfile'


function getResumeUrl(
  file: string | null | undefined,
): string | null {
  if (!file?.trim()) return null

  try {
    // Cloudinary or another absolute URL
    if (/^https?:\/\//i.test(file)) {
      return file
    }

    // Use the existing API configuration
    const apiUrl =
      import.meta.env.VITE_API_BASE_URL ||
      'http://localhost:8000/api'

    const backendOrigin = new URL(apiUrl).origin

    // Handle relative media paths
    return new URL(file, `${backendOrigin}/`).toString()
  } catch {
    return null
  }
}


async function downloadResume(url: string): Promise<void> {
  let objectUrl: string | null = null

  try {
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(
        `Resume download failed: ${response.status}`,
      )
    }

    const blob = await response.blob()

    if (blob.size === 0 || blob.type !== 'application/pdf') {
        throw new Error('The downloaded file is not a valid PDF.')
    }

    objectUrl = URL.createObjectURL(blob)

    const link = document.createElement('a')

    link.href = objectUrl
    link.download = 'Radia-Mahbub-Resume.pdf'

    document.body.appendChild(link)
    link.click()
    link.remove()
  } catch (error) {
    console.error('Resume download failed:', error)

    // Fallback: open the original PDF if direct download fails.
    window.open(url, '_blank', 'noopener,noreferrer')
  } finally {
    if (objectUrl) {
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl!)
      }, 1000)
    }
  }
}

export default function ResumePage() {
  const {
    data: profile,
    isLoading,
    isError,
  } = useProfile()

  const displayName =
    profile?.full_name?.trim() || 'Radia Mahbub'

  const headline =
    profile?.headline || 'Full-stack Developer'

  const resumeUrl = getResumeUrl(profile?.resume_file)

  return (
    <>
      <title>Resume | Radia Mahbub</title>

      <meta
        name="description"
        content="Explore the professional profile, technical background, and resume of Radia Mahbub."
      />

      <div>
        {/* Hero */}
        <section className="hero-section relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="hero-orb hero-orb--one"
          />

          <div
            aria-hidden="true"
            className="hero-orb hero-orb--two"
          />

          <SectionReveal>
            <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 pt-12 pb-20 sm:px-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-12 lg:pt-16 lg:pb-24">

              {/* Hero content */}
              <div className="max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/70 px-4 py-2 text-xs font-medium tracking-[0.12em] text-muted">
                  <span className="h-2 w-2 rounded-full bg-brass shadow-[0_0_12px_var(--color-brass)]" />
                  PROFESSIONAL PROFILE
                </div>

                <p className="mb-4 text-xs font-semibold tracking-[0.28em] text-brass">
                  BEHIND THE WORK
                </p>

                <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  My professional
                  <br />
                  <span className="brass-gradient text-brass">
                    journey.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
                  A considered overview of my background, technical
                  capabilities, and the experiences shaping my approach
                  to software engineering.
                </p>

                {/* Resume actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {resumeUrl ? (
                    <>
                      {/* Download */}
                      <button
                        type="button"
                        onClick={() => downloadResume(resumeUrl)}
                        className="brass-shimmer brass-button group inline-flex items-center gap-3 px-7 py-3.5 text-sm font-semibold text-[#151311] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_-12px_var(--color-brass)]"
                      >
                        Download resume

                        <ArrowDownToLine
                          size={17}
                          className="transition-transform duration-300 group-hover:translate-y-0.5"
                        />
                      </button>

                      {/* Preview */}
                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-brass hover:text-brass"
                      >
                        Preview resume

                        <ArrowUpRight size={17} />
                      </a>
                    </>
                  ) : (
                    <span className="text-sm text-muted">
                      {isLoading
                        ? 'Checking resume...'
                        : isError
                          ? 'Resume could not be loaded'
                          : 'Resume currently unavailable'}
                    </span>
                  )}
                </div>
              </div>

              {/* Resume identity panel */}
              <div className="relative mx-auto mt-4 w-full max-w-md lg:mt-0">
                <div className="relative overflow-hidden border border-brass/30 bg-surface/70 p-7 sm:p-8">

                  {/* Background number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-8 select-none font-serif text-[10rem] leading-none text-brass/[0.05]"
                  >
                    01
                  </span>

                  {/* Header */}
                  <div className="relative flex items-center justify-between border-b border-border pb-4">
                    <span className="text-[9px] font-semibold tracking-[0.25em] text-brass">
                      PERSONAL ARCHIVE
                    </span>

                    <span className="font-mono text-[10px] tracking-wider text-muted">
                      RM / 001
                    </span>
                  </div>

                  {/* Identity */}
                  <div className="relative mt-8 flex items-center gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-brass/40">
                      <span className="font-serif text-3xl text-brass">
                        RM
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="font-serif text-2xl font-medium text-foreground">
                        {displayName}
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        {headline}
                      </p>
                    </div>
                  </div>

                  {/* Specialization */}
                  <div className="relative mt-8 border-t border-border pt-5">
                    <p className="text-[9px] font-semibold tracking-[0.22em] text-brass">
                      AREA OF FOCUS
                    </p>

                    <p className="mt-2 font-serif text-xl text-foreground">
                      Software Engineering
                    </p>

                    <p className="mt-1 text-xs leading-6 text-muted">
                      Building thoughtful digital experiences through code.
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="relative mt-7 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-[9px] tracking-[0.18em] text-muted">
                      PROFESSIONAL PROFILE
                    </span>

                    <span className="flex items-center gap-2 text-[10px] text-muted">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLoading
                            ? 'bg-muted'
                            : resumeUrl
                              ? 'bg-brass'
                              : 'bg-ember'
                        }`}
                      />

                      {isLoading
                        ? 'Checking'
                        : resumeUrl
                          ? 'Available'
                          : 'Awaiting upload'}
                    </span>
                  </div>
                </div>

                {/* Subtle document accent */}
                <div
                  aria-hidden="true"
                  className="absolute -right-1.5 top-6 bottom-6 w-px bg-brass/50"
                />
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Areas of focus */}
        <section className="border-t border-border">
          <SectionReveal>
            <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
              <div className="max-w-2xl">
                <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-brass">
                  WHAT SHAPES MY JOURNEY
                </p>

                <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
                  The foundations
                  <br />
                  <span className="text-brass">
                    behind the work.
                  </span>
                </h2>

                <p className="mt-6 text-sm leading-8 text-muted">
                  A combination of technical practice, hands-on projects,
                  and ongoing learning.
                </p>
              </div>

              <div className="mt-14 grid gap-5 md:grid-cols-3">
                {/* Technical practice */}
                <article className="card-accent-line group rounded-2xl border border-border bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 sm:p-8">
                  <div className="flex items-center justify-between">
                    <Code2
                      size={23}
                      strokeWidth={1.5}
                      className="text-brass"
                    />

                    <span className="font-mono text-xs text-muted">
                      01
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-foreground">
                    Technical practice
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    Backend and frontend development, APIs, databases,
                    and the technologies used to build complete web
                    applications.
                  </p>

                  <Link
                    to="/skills"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-brass transition-colors hover:text-ember"
                  >
                    Explore my skills <ArrowUpRight size={15} />
                  </Link>
                </article>

                {/* Project experience */}
                <article className="card-accent-line group rounded-2xl border border-border bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 sm:p-8">
                  <div className="flex items-center justify-between">
                    <BriefcaseBusiness
                      size={23}
                      strokeWidth={1.5}
                      className="text-brass"
                    />

                    <span className="font-mono text-xs text-muted">
                      02
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-foreground">
                    Project experience
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    Practical development work involving application
                    structure, database design, implementation, and
                    problem-solving.
                  </p>

                  <Link
                    to="/projects"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-brass transition-colors hover:text-ember"
                  >
                    Explore my projects <ArrowUpRight size={15} />
                  </Link>
                </article>

                {/* Learning and growth */}
                <article className="card-accent-line group rounded-2xl border border-border bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 sm:p-8">
                  <div className="flex items-center justify-between">
                    <GraduationCap
                      size={24}
                      strokeWidth={1.5}
                      className="text-brass"
                    />

                    <span className="font-mono text-xs text-muted">
                      03
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl text-foreground">
                    Learning & growth
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    Building a stronger foundation through education,
                    certifications, experimentation, and continuous
                    technical learning.
                  </p>

                  <Link
                    to="/experience"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-brass transition-colors hover:text-ember"
                  >
                    Explore my journey <ArrowUpRight size={15} />
                  </Link>
                </article>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Closing statement */}
        <section className="relative overflow-hidden border-t border-border">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brass/5 blur-[100px]"
          />

          <SectionReveal>
            <div className="relative mx-auto max-w-7xl px-6 py-28 text-center sm:px-10 lg:px-12">
              <Sparkles
                size={23}
                strokeWidth={1.4}
                className="mx-auto mb-7 text-brass"
              />

              <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-brass">
                THE NEXT CHAPTER
              </p>

              <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Every experience is
                <br />
                <span className="text-brass">
                  part of the journey.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-muted">
                I'm always interested in meaningful opportunities,
                thoughtful collaboration, and the chance to build
                something useful.
              </p>

              <Link
                to="/contact"
                className="brass-shimmer brass-button group mt-10 inline-flex items-center gap-3 px-7 py-3.5 text-sm font-semibold text-[#151311] transition-all duration-300 hover:-translate-y-1"
              >
                Let's connect

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </SectionReveal>
        </section>
      </div>
    </>
  )
}
