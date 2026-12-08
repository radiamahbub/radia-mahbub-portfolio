
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock3, Sparkles } from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import PageIntro from '@/components/ui/PageIntro'
import Reveal from '@/components/ui/Reveal'
import Pagination from '@/components/ui/Pagination'
import { useBlogCategories, useBlogPosts } from '@/hooks/useBlog'

const PAGE_SIZE = 6

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const {
    data: postsData,
    isLoading: postsLoading,
    isError: postsError,
    isPlaceholderData,
  } = useBlogPosts(currentPage, {
    category: activeCategory === 'all' ? undefined : activeCategory,
  })

  const { data: categoriesData } = useBlogCategories()

  const posts = isPlaceholderData ? [] : postsData?.results ?? []
  const categories = categoriesData?.results ?? []
  const totalPosts = isPlaceholderData ? 0 : postsData?.count ?? 0

  const isLoading = postsLoading || isPlaceholderData

  const handleCategoryChange = (category: string) => {
    if (category === activeCategory) return

    setActiveCategory(category)
    setCurrentPage(1)
  }

  const featuredPost = posts.find((post) => post.is_featured)

  const regularPosts = posts.filter(
    (post) => post.id !== featuredPost?.id,
  )

  return (
    <>
      <title>Code Radia | Blog & Journal</title>
      <meta
        name="description"
        content="Thoughts on software engineering, science, and technology by Radia Mahbub."
      />

      {/* Page introduction */}
      <PageSection className="!pb-2 !pt-22 sm:!pb-3 sm:!pt-22">
        <PageContainer>
          <Reveal>
            <PageIntro
              eyebrow="The Journal"
              title={
                <>
                  Thoughts on code,
                  <span className="text-brass italic">
                    {' '}science & technology.
                  </span>
                </>
              }
              description="A personal space for exploring software engineering, sharing what I learn, and reflecting on ideas that connect technology with the world around us."
            />

            <p className="mb-1 font-serif text-2xl italic text-brass sm:text-3xl">
              Code Radia
            </p>
          </Reveal>
        </PageContainer>
      </PageSection>

      {/* Category filters */}
      <PageSection className="!py-1">
        <PageContainer>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 border-y border-border py-3">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                aria-pressed={activeCategory === 'all'}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  activeCategory === 'all'
                    ? 'border-brass bg-brass/10 text-brass'
                    : 'border-border text-muted hover:border-brass hover:text-foreground'
                }`}
              >
                All articles
              </button>

              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  onClick={() => handleCategoryChange(category.slug)}
                  aria-pressed={activeCategory === category.slug}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    activeCategory === category.slug
                      ? 'border-brass bg-brass/10 text-brass'
                      : 'border-border text-muted hover:border-brass hover:text-foreground'
                  }`}
                >
                  {category.name}
                  <span className="ml-2 opacity-60">
                    {category.post_count}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </PageContainer>
      </PageSection>

      {/* Articles */}
      <PageSection className="!pb-8 !pt-3 sm:!pb-10 sm:!pt-4">
        <PageContainer>
          {isLoading ? (
            <div
              className="flex items-center gap-3 py-24 text-sm text-muted"
              role="status"
              aria-live="polite"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              Loading articles...
            </div>
          ) : postsError ? (
            <div className="border-l-2 border-ember py-4 pl-5" role="alert">
              <p className="text-sm text-ember">
                Unable to load articles right now. Please try again later.
              </p>
            </div>
          ) : posts.length === 0 ? (
            <div className="mx-auto max-w-xl py-24 text-center">
              <BookOpen
                size={34}
                strokeWidth={1.2}
                className="mx-auto mb-6 text-brass"
              />

              <p className="mb-3 font-serif text-3xl text-foreground">
                The next chapter is coming.
              </p>

              <p className="leading-7 text-muted">
                {activeCategory === 'all'
                  ? 'Articles on software, science, and technology will appear here as they are published.'
                  : 'There are no published articles in this category yet.'}
              </p>

              {activeCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange('all')}
                  className="mt-6 text-sm text-brass hover:text-foreground"
                >
                  View all articles
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Featured article */}
              {featuredPost && (
                <Reveal>
                  <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface/60 transition-colors duration-300 hover:border-brass/40 md:grid-cols-2">
                    <div className="relative min-h-70 h-full overflow-hidden bg-background md:min-h-97.5">
                      {featuredPost.cover_image ? (
                        <img
                          src={featuredPost.cover_image}
                          alt={
                            featuredPost.cover_alt_text ||
                            featuredPost.title
                          }
                          loading="eager"
                          fetchPriority="high"
                          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full min-h-64 items-center justify-center">
                          <Sparkles
                            size={48}
                            strokeWidth={1}
                            className="text-brass"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                      <span className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brass">
                        <Sparkles size={14} />
                        Featured article
                      </span>

                      <p className="mb-3 text-xs text-muted">
                        {featuredPost.category || 'Journal'}
                      </p>

                      <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                        {featuredPost.title}
                      </h2>

                      <p className="mt-5 leading-7 text-muted">
                        {featuredPost.excerpt}
                      </p>

                      <div className="mt-7 flex flex-wrap items-center gap-4 text-xs text-muted">
                        <span>
                          {new Date(
                            featuredPost.published_at,
                          ).toLocaleDateString('en', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </span>

                        <span className="flex items-center gap-1">
                          <Clock3 size={13} />
                          {featuredPost.reading_time} min read
                        </span>
                      </div>

                      <Link
                        to={`/blog/${encodeURIComponent(featuredPost.slug)}`}
                        className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-brass transition-all hover:gap-4 hover:text-ember"
                      >
                        Read article
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )}

              {/* Regular articles */}
              {regularPosts.length > 0 && (
                <div>
                  <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brass">
                        From the journal
                      </p>
                      <h2 className="font-serif text-3xl text-foreground">
                        {featuredPost ? 'More to explore' : 'Latest articles'}
                      </h2>
                    </div>

                    <span className="text-xs tabular-nums text-muted">
                      {totalPosts} {totalPosts === 1 ? 'article' : 'articles'}
                    </span>
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {regularPosts.map((post, index) => (
                      <Reveal key={post.id} delay={index * 0.06}>
                        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:bg-surface">
                          <div className="relative aspect-[16/10] overflow-hidden bg-background">
                            {post.cover_image ? (
                              <img
                                src={post.cover_image}
                                alt={post.cover_alt_text || post.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <BookOpen
                                  size={32}
                                  strokeWidth={1}
                                  className="text-brass"
                                />
                              </div>
                            )}
                          </div>

                          <div className="flex flex-1 flex-col p-6">
                            <p className="text-xs uppercase tracking-wider text-brass">
                              {post.category || 'Journal'}
                            </p>

                            <h3 className="mt-3 font-serif text-2xl leading-snug text-foreground transition-colors group-hover:text-brass">
                              {post.title}
                            </h3>

                            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-muted">
                              {post.excerpt}
                            </p>

                            {post.tags.length > 0 && (
                              <div className="mt-5 flex flex-wrap gap-2">
                                {post.tags.slice(0, 3).map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
                              <span>
                                {new Date(post.published_at).toLocaleDateString(
                                  'en',
                                  {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  },
                                )}
                              </span>

                              <span className="flex items-center gap-1">
                                <Clock3 size={13} />
                                {post.reading_time} min
                              </span>
                            </div>

                            <Link
                              to={`/blog/${encodeURIComponent(post.slug)}`}
                              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brass transition-all group-hover:gap-4 group-hover:text-ember"
                            >
                              Read article
                              <ArrowRight size={15} />
                            </Link>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              <Pagination
                currentPage={currentPage}
                totalCount={totalPosts}
                pageSize={PAGE_SIZE}
                onPageChange={setCurrentPage}
                className="border-t border-border pt-6"
              />
            </div>
          )}
        </PageContainer>
      </PageSection>
    </>
  )
}
