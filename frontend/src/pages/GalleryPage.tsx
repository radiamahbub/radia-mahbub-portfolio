
import { useState } from 'react'
import {
  Image as ImageIcon,
  Images,
  Sparkles,
} from 'lucide-react'

import PageContainer from '@/components/ui/PageContainer'
import PageSection from '@/components/ui/PageSection'
import PageIntro from '@/components/ui/PageIntro'
import Reveal from '@/components/ui/Reveal'
import Pagination from '@/components/ui/Pagination'
import { useArtworks, useCollections } from '@/hooks/useGallery'

const PAGE_SIZE = 6

export default function GalleryPage() {
  const [activeCollection, setActiveCollection] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  const {
    data: artworksData,
    isLoading: artworksLoading,
    isError: artworksError,
  } = useArtworks(currentPage, {
    collection:
      activeCollection === 'all' ? undefined : activeCollection,
  })

  const {
    data: collectionsData,
    isLoading: collectionsLoading,
    isError: collectionsError,
  } = useCollections()

  const artworks = artworksData?.results ?? []
  const collections = collectionsData?.results ?? []

  const isLoading = artworksLoading || collectionsLoading
  const isError = artworksError || collectionsError
  const totalArtworks = artworksData?.count ?? 0

  const handleCollectionChange = (collection: string) => {
    setActiveCollection(collection)
    setCurrentPage(1)
  }

  return (
    <>
      <title>Gallery | Radia Mahbub</title>
      <meta
        name="description"
        content="A collection of paintings and creative artwork by Radia Mahbub."
      />

      <PageSection className="pt-16 sm:pt-20">
        <PageContainer>
          <Reveal>
            <PageIntro
              eyebrow="Beyond the screen"
              title={
                <>
                  A Creative
                  <span className="text-brass italic">
                    {' '}Perspective.
                  </span>
                </>
              }
              description="A personal collection of paintings and creative explorations. A different way of observing details, expressing ideas, and finding inspiration beyond technology."
            />
          </Reveal>

          <Reveal>
            <div className="mb-12 flex flex-col gap-5 rounded-2xl border border-border bg-surface/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brass/20 bg-brass/10 text-brass">
                  <Images size={22} />
                </div>

                <div>
                  <p className="font-serif text-2xl text-foreground">
                    Artsy Radia
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
                    Painting is one of the ways I explore creativity,
                    patience, and visual storytelling.
                  </p>
                </div>
              </div>

              {!isLoading && !isError && (
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span className="font-serif text-3xl text-brass">
                    {totalArtworks}
                  </span>
                  <span className="max-w-20 leading-5">
                    Artworks in collection
                  </span>
                </div>
              )}
            </div>
          </Reveal>

          {isLoading ? (
            <div className="flex items-center gap-3 py-20 text-sm text-muted">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              Loading gallery...
            </div>
          ) : isError ? (
            <div className="border-l-2 border-ember py-4 pl-5">
              <p className="text-sm text-ember">
                Unable to load the gallery. Please try again later.
              </p>
            </div>
          ) : (
            <>
              {collections.length > 0 && (
                <Reveal>
                  <div className="mb-10">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="h-px w-6 bg-brass" />
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                        Browse collections
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleCollectionChange('all')}
                        aria-pressed={activeCollection === 'all'}
                        className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                          activeCollection === 'all'
                            ? 'border-brass/50 bg-brass/10 text-brass'
                            : 'border-border text-muted hover:border-brass/40 hover:text-foreground'
                        }`}
                      >
                        All artwork
                      </button>

                      {collections.map((collection) => (
                        <button
                          key={collection.id}
                          type="button"
                          onClick={() =>
                            handleCollectionChange(collection.slug)
                          }
                          aria-pressed={
                            activeCollection === collection.slug
                          }
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                            activeCollection === collection.slug
                              ? 'border-brass/50 bg-brass/10 text-brass'
                              : 'border-border text-muted hover:border-brass/40 hover:text-foreground'
                          }`}
                        >
                          {collection.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {artworks.length > 0 ? (
                <>
                  <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                    {artworks.map((artwork, index) => (
                      <Reveal
                        key={artwork.id}
                        delay={(index % 3) * 0.07}
                        className="mb-5 break-inside-avoid"
                      >
                        <article className="group relative mb-5 overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all duration-300 hover:border-brass/40">
                          <div
                            className="relative overflow-hidden bg-surface"
                            onContextMenu={(event) => event.preventDefault()}
                          >
                            {artwork.image && (
                              <img
                                src={artwork.image}
                                alt={artwork.alt_text || artwork.title}
                                loading="lazy"
                                draggable={false}
                                onDragStart={(event) =>
                                  event.preventDefault()
                                }
                                onContextMenu={(event) =>
                                  event.preventDefault()
                                }
                                className="h-auto w-full select-none object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                              />
                            )}

                            {/* Transparent protection overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25" />

                            {/* Subtle brass tint */}
                            <div className="pointer-events-none absolute inset-0 bg-brass/[0.04]" />

                            {artwork.is_featured && (
                              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
                                <Sparkles size={11} />
                                Featured
                              </span>
                            )}

                            {/* Existing hover overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                            <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                              <p className="font-serif text-xl text-white">
                                {artwork.title}
                              </p>

                              {artwork.medium_label && (
                                <p className="mt-1 text-xs text-white/75">
                                  {artwork.medium_label}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="p-5">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h2 className="font-serif text-xl text-foreground">
                                  {artwork.title}
                                </h2>

                                {artwork.medium_label && (
                                  <p className="mt-1 text-xs text-muted">
                                    {artwork.medium_label}
                                  </p>
                                )}
                              </div>

                              {artwork.year && (
                                <span className="shrink-0 text-xs text-muted">
                                  {artwork.year}
                                </span>
                              )}
                            </div>

                            {artwork.description && (
                              <p className="mt-3 text-sm leading-7 text-muted">
                                {artwork.description}
                              </p>
                            )}
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalCount={totalArtworks}
                    pageSize={PAGE_SIZE}
                    onPageChange={setCurrentPage}
                    className="mt-12 border-t border-border pt-8"
                  />
                </>
              ) : (
                <div className="rounded-2xl border border-border bg-surface/50 px-6 py-16 text-center">
                  <ImageIcon
                    size={28}
                    className="mx-auto mb-4 text-brass"
                  />

                  <h2 className="font-serif text-2xl text-foreground">
                    No artwork found
                  </h2>

                  <p className="mt-3 text-sm text-muted">
                    {activeCollection === 'all'
                      ? 'Artwork will appear here once it has been added.'
                      : 'There are no artworks in this collection yet.'}
                  </p>

                  {activeCollection !== 'all' && (
                    <button
                      type="button"
                      onClick={() => handleCollectionChange('all')}
                      className="mt-5 text-sm font-medium text-brass transition-colors hover:text-foreground"
                    >
                      View all artwork
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </PageContainer>
      </PageSection>
    </>
  )
}
