
import {
  Code2,
  Database,
  Layers3,
  Monitor,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import PageIntro from '@/components/ui/PageIntro'
import Reveal from '@/components/ui/Reveal'
import { useSkillCategories } from '@/hooks/useSkills'

const categoryIcons = [
  Code2,
  Monitor,
  Server,
  Database,
  Layers3,
  Wrench,
]

export default function SkillsPage() {
  const {
    data: categoriesData,
    isLoading,
    isError,
  } = useSkillCategories()

  const categories = categoriesData?.results ?? []

  return (
    <>
      <title>Skills & Technologies | Radia Mahbub</title>
      <meta
        name="description"
        content="Explore my technical skills, programming languages, frameworks, databases, and development tools."
      />

      <PageSection className="pt-16 sm:pt-20">
        <PageContainer>
          <Reveal>
            <PageIntro
              eyebrow="Technical toolkit"
              title={
                <>
                  Skills &
                  <span className="text-brass italic">
                    {' '}Technologies.
                  </span>
                </>
              }
              description="The languages, frameworks, tools, and technologies I work with to build web applications and explore software engineering."
            />
          </Reveal>

          {/* Introductory statement */}
          <Reveal>
            <div className="mb-14 flex items-start gap-4 border-l-2 border-brass/60 py-2 pl-5 sm:pl-7">
              <Sparkles
                size={19}
                className="mt-1 shrink-0 text-brass"
              />
              <p className="max-w-3xl text-sm leading-8 text-muted sm:text-base">
                My toolkit continues to evolve through hands-on projects,
                experimentation, and continuous learning. I focus on
                understanding the fundamentals behind the technologies
                I use—not just the tools themselves.
              </p>
            </div>
          </Reveal>

          {isLoading ? (
            <div className="flex items-center gap-3 py-20 text-sm text-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              Loading technical skills...
            </div>
          ) : isError ? (
            <div className="border-l-2 border-ember py-4 pl-5">
              <p className="text-sm text-ember">
                Unable to load skills. Please try again later.
              </p>
            </div>
          ) : categories.length > 0 ? (
            <>
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-brass">
                    Areas of practice
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-foreground">
                    My Technical Stack
                  </h2>
                </div>

                <span className="hidden text-sm text-muted sm:block">
                  {categories.length} skill categories
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {categories.map((category, index) => {
                  const Icon =
                    categoryIcons[index % categoryIcons.length]

                  return (
                    <Reveal key={category.id} delay={(index % 2) * 0.08}>
                      <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface sm:p-7">
                        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                        <div className="mb-6 flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brass/20 bg-brass/10 text-brass">
                            <Icon size={22} />
                          </div>

                          <div>
                            <h3 className="font-serif text-2xl text-foreground">
                              {category.name}
                            </h3>

                            <p className="mt-1 text-xs text-muted">
                              {category.skills?.length ?? 0} technologies
                            </p>
                          </div>
                        </div>

                        {category.description && (
                          <p className="mb-6 text-sm leading-7 text-muted">
                            {category.description}
                          </p>
                        )}

                        {category.skills?.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {category.skills.map((skill) => (
                              <span
                                key={skill.id}
                                className="rounded-lg border border-border bg-background/60 px-3 py-2 text-xs font-medium text-muted transition-all duration-200 hover:border-brass/40 hover:bg-brass/10 hover:text-brass"
                                title={skill.description || skill.name}
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted">
                            Skills in this category will be added soon.
                          </p>
                        )}
                      </article>
                    </Reveal>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-border bg-surface/50 px-6 py-16 text-center">
              <Code2
                size={28}
                className="mx-auto mb-4 text-brass"
              />

              <h2 className="font-serif text-2xl text-foreground">
                Building my toolkit
              </h2>

              <p className="mt-3 text-sm text-muted">
                Technical skills will appear here soon.
              </p>
            </div>
          )}
        </PageContainer>
      </PageSection>
    </>
  )
}
