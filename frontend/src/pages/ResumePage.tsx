
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
} from 'lucide-react'

import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import { useProfile } from '@/hooks/useProfile'

export default function ResumePage() {
  const {
    data: profile,
    isLoading,
    isError,
  } = useProfile()

  return (
    <>
      <title>Resume | Radia Mahbub</title>
      <meta
        name="description"
        content="View and download Radia Mahbub's professional resume and software development background."
      />

      <Section className="pt-16 sm:pt-24">
        <Container>
          <Reveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-brass">
              Professional profile
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl">
              A closer look at
              <span className="font-serif font-normal italic text-brass">
                {' '}my journey.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-muted">
              A concise overview of my background, technical capabilities,
              and experience in software development.
            </p>
          </Reveal>

          {isLoading && (
            <p className="mt-16 text-sm text-muted">
              Loading resume information...
            </p>
          )}

          {isError && (
            <p className="mt-16 text-sm text-ember">
              Unable to load resume information. Please try again later.
            </p>
          )}

          {!isLoading && !isError && profile && (
            <Reveal>
              <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_0.75fr]">
                <div className="rounded-2xl border border-border bg-surface/60 p-7 sm:p-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brass/30 bg-background text-brass">
                    <FileText size={26} />
                  </div>

                  <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-brass">
                    Curriculum vitae
                  </p>

                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {profile.full_name || 'Radia Mahbub'}
                  </h2>

                  <p className="mt-3 text-lg text-muted">
                    {profile.headline || 'Full-stack Developer'}
                  </p>

                  <p className="mt-6 max-w-xl text-sm leading-8 text-muted">
                    {profile.short_intro ||
                      'Explore my professional background, technical skills, and development journey.'}
                  </p>

                  {profile.resume_file ? (
                    <div className="mt-9 flex flex-wrap gap-3">
                      <a
                        href={profile.resume_file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3 text-sm font-semibold text-[#151311] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                      >
                        <ArrowDownToLine size={17} />
                        Download resume
                      </a>

                      <a
                        href={profile.resume_file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-brass hover:text-brass"
                      >
                        Preview
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-9 rounded-xl border border-border bg-background p-5">
                      <p className="text-sm leading-7 text-muted">
                        My resume is being prepared. Please check back later.
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <Code2 size={20} className="text-brass" />
                      <h3 className="font-semibold text-foreground">
                        Technical focus
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      Full-stack web development, software engineering,
                      backend systems, databases, and modern frontend
                      technologies.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <BriefcaseBusiness size={20} className="text-brass" />
                      <h3 className="font-semibold text-foreground">
                        Professional journey
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      Explore my experience, responsibilities, projects,
                      and practical software development work.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <GraduationCap size={21} className="text-brass" />
                      <h3 className="font-semibold text-foreground">
                        Academic background
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      Discover my educational qualifications,
                      certifications, and continuous learning journey.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </Container>
      </Section>
    </>
  )
}
