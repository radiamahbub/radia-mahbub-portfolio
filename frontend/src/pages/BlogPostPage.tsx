
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowUpRight, Clock3 } from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import Reveal from '@/components/ui/Reveal'
import { useBlogPost } from '@/hooks/useBlog'

export default function BlogPostPage() {
  const { slug = '' } = useParams()
  const { data: post, isLoading, isError } = useBlogPost(slug)

  useEffect(() => {
    if (!post) return

    const previousTitle = document.title

    let descriptionTag = document.querySelector(
      'meta[name="description"]',
    ) as HTMLMetaElement | null

    const createdDescriptionTag = !descriptionTag
    const previousDescription = descriptionTag?.content

    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }

    document.title = post.seo_title || `${post.title} | Code Radia`
    descriptionTag.content = post.seo_description || post.excerpt

    return () => {
      document.title = previousTitle

      if (createdDescriptionTag) {
        descriptionTag?.remove()
      } else if (descriptionTag && previousDescription !== undefined) {
        descriptionTag.content = previousDescription
      }
    }
  }, [post])

  if (isLoading) {
    return (
      <PageSection className="!py-20 sm:!py-24">
        <PageContainer>
          <div
            className="flex items-center justify-center gap-3 text-sm text-muted"
            role="status"
            aria-live="polite"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
            Loading article...
          </div>
        </PageContainer>
      </PageSection>
    )
  }

  if (isError || !post) {
    return (
      <PageSection className="!py-20 sm:!py-24">
        <PageContainer>
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-brass">
              Code Radia Journal
            </p>

            <h1 className="font-serif text-4xl text-foreground">
              Article not found
            </h1>

            <p className="mt-4 leading-7 text-muted">
              This article may have been moved or is no longer available.
            </p>

            <Link
              to="/blog"
              className="mt-6 inline-flex items-center gap-2 text-sm text-brass transition-all hover:gap-3 hover:text-ember"
            >
              <ArrowLeft size={16} />
              Back to Code Radia
            </Link>
          </div>
        </PageContainer>
      </PageSection>
    )
  }

  const formattedDate = new Date(post.published_at).toLocaleDateString(
    'en',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  )

  return (
    <>
      {/* Article introduction */}
      <PageSection className="!pb-6 !pt-12 sm:!pb-8 sm:!pt-16">
        <PageContainer>
          <Reveal>
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brass"
            >
              <ArrowLeft size={16} />
              Back to Code Radia
            </Link>

            <div className="mx-auto max-w-4xl">
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs">
                {post.category && (
                  <span className="rounded-full border border-brass/40 px-3 py-1.5 text-brass">
                    {post.category}
                  </span>
                )}

                {post.is_featured && (
                  <span className="flex items-center gap-2 text-brass">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                    Featured article
                  </span>
                )}
              </div>

              <h1 className="font-serif text-4xl leading-[1.12] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                {post.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-muted md:text-lg">
                {post.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border py-4 text-xs text-muted">
                <span>{formattedDate}</span>

                <span className="flex items-center gap-2">
                  <Clock3 size={14} />
                  {post.reading_time} min read
                </span>

                <span>Code Radia Journal</span>
              </div>
            </div>
          </Reveal>
        </PageContainer>
      </PageSection>

      {/* Cover image */}
      {post.cover_image && (
        <PageSection className="!py-3 sm:!py-4">
          <PageContainer>
            <Reveal>
              <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface">
                <img
                  src={post.cover_image}
                  alt={post.cover_alt_text || post.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="max-h-[520px] w-full object-cover"
                />
              </div>
            </Reveal>
          </PageContainer>
        </PageSection>
      )}

      {/* Article content */}
      <PageSection className="!pb-8 !pt-5 sm:!pb-10 sm:!pt-6">
        <PageContainer>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <article
                className="
                  break-words text-base leading-7 text-foreground
                  [&_h1]:mb-5 [&_h1]:mt-10 [&_h1]:font-serif [&_h1]:text-4xl
                  [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl
                  [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-2xl
                  [&_p]:mb-4
                  [&_a]:text-brass [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-ember
                  [&_strong]:font-semibold
                  [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-7
                  [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-7
                  [&_li]:pl-1
                  [&_blockquote]:my-7 [&_blockquote]:border-l-2 [&_blockquote]:border-brass [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-muted
                  [&_pre]:my-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border [&_pre]:bg-surface [&_pre]:p-5
                  [&_code]:rounded [&_code]:bg-surface [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm
                  [&_pre_code]:bg-transparent [&_pre_code]:p-0
                  [&_hr]:my-8 [&_hr]:border-border
                  [&_table]:my-7 [&_table]:w-full [&_table]:border-collapse
                  [&_th]:border [&_th]:border-border [&_th]:bg-surface [&_th]:p-3 [&_th]:text-left
                  [&_td]:border [&_td]:border-border [&_td]:p-3
                  [&_img]:my-7 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl
                "
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    img: ({ src, alt }) => (
                      <img
                        src={src}
                        alt={alt || ''}
                        loading="lazy"
                        decoding="async"
                      />
                    ),
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </article>

              {post.tags.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted">
                    Filed under
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </PageContainer>
      </PageSection>

      {/* Explore more */}
      <PageSection className="!pb-12 !pt-4 sm:!pb-16 sm:!pt-6">
        <PageContainer>
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface px-6 py-8 text-center sm:px-10 sm:py-10">
              <p className="font-serif text-3xl text-foreground">
                Curious about more?
              </p>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
                Explore more thoughts, discoveries, and ideas from the Code Radia journal.
              </p>

              <Link
                to="/blog"
                className="mt-6 inline-flex items-center gap-2 text-sm text-brass transition-all hover:gap-4 hover:text-ember"
              >
                Explore all articles
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </PageContainer>
      </PageSection>
    </>
  )
}
