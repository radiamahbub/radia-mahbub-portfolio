
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import { useProfile } from '@/hooks/useProfile'

export default function AboutPage() {
  const { data: profile, isLoading, isError } = useProfile()

  const name = profile?.full_name || 'Radia Mahbub'
  const headline = profile?.headline || 'Full-stack Developer'

  const preventImageAction = (event: React.SyntheticEvent) => {
    event.preventDefault()
  }

  return (
    <>
      <title>About Me | {name}</title>
      <meta
        name="description"
        content={
          profile?.short_intro ||
          `Learn more about ${name}, a ${headline}.`
        }
      />

      <Section className="pt-14! sm:pt-20!">
        <Container>
          <Reveal>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-brass">
              A little about me
            </p>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl">
              Beyond the code,
              <span className="font-serif font-normal italic text-brass">
                {' '}there is a story.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-9 text-muted">
              {profile?.short_intro ||
                'I am a developer driven by curiosity, continuous learning, and the desire to build meaningful software.'}
            </p>
          </Reveal>

          {isLoading && (
            <p className="mt-12 text-sm text-muted">
              Loading profile...
            </p>
          )}

          {isError && (
            <p className="mt-12 text-sm text-ember">
              Unable to load profile information. Please try again later.
            </p>
          )}

          {!isLoading && !isError && (
            <div className="mt-16 grid gap-12 border-t border-border pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <Reveal>
                <div className="space-y-8">
                  {profile?.profile_image ? (
                    <div
                      className="group relative isolate overflow-hidden rounded-2xl border border-border bg-surface"
                      onContextMenu={preventImageAction}
                    >
                      <img
                        src={profile.profile_image}
                        alt={name}
                        draggable={false}
                        onDragStart={preventImageAction}
                        onContextMenu={preventImageAction}
                        className="h-auto w-full select-none object-contain"
                      />

                      {/* Transparent image protection overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25"
                      />

                      {/* Subtle theme-colored overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-brass/[0.04]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/5] items-center justify-center rounded-2xl border border-border bg-surface">
                      <span className="font-serif text-7xl text-brass">
                        {name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <div>
                    <p className="text-2xl font-semibold text-foreground">
                      {name}
                    </p>
                    <p className="mt-2 text-sm text-brass">
                      {headline}
                    </p>

                    {profile?.location && (
                      <p className="mt-3 text-sm text-muted">
                        {profile.location}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              <div className="space-y-12">
                <Reveal>
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      My background
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      Who I am
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {profile?.about ||
                        'My journey in technology is shaped by curiosity, practical experience, and a continuous desire to learn.'}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      How I work
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      Engineering approach
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {profile?.engineering_approach ||
                        'I value thoughtful problem-solving, maintainable code, meaningful user experiences, and learning through building.'}
                    </p>
                  </div>
                </Reveal>

                <Reveal>
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      Beyond development
                    </p>

                    <h2 className="mb-5 font-serif text-3xl text-foreground sm:text-4xl">
                      Interests & curiosity
                    </h2>

                    <p className="whitespace-pre-line text-base leading-8 text-muted">
                      {profile?.interests ||
                        'I enjoy exploring science, technology, creative ideas, and the many ways knowledge can be applied to solve problems.'}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}
