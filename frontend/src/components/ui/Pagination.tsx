
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'

interface PaginationProps {
  currentPage: number
  totalCount: number
  pageSize?: number
  onPageChange: (page: number) => void
  className?: string
}

export default function Pagination({
  currentPage,
  totalCount,
  pageSize = 6,
  onPageChange,
  className,
}: PaginationProps) {
  const totalPages = Math.ceil(totalCount / pageSize)

  if (totalPages <= 1) return null

  const getPages = () => {
    const pages: (number | 'ellipsis')[] = []

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    pages.push(1)

    if (currentPage > 3) {
      pages.push('ellipsis')
    }

    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)

    for (let page = start; page <= end; page++) {
      pages.push(page)
    }

    if (currentPage < totalPages - 2) {
      pages.push('ellipsis')
    }

    pages.push(totalPages)

    return pages
  }

  const pages = getPages()

  const buttonClass =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-full border text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-35'

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        'flex flex-col items-center justify-between gap-5 sm:flex-row',
        className,
      )}
    >
      <p className="text-sm text-muted">
        Showing{' '}
        <span className="font-medium text-foreground">
          {(currentPage - 1) * pageSize + 1}
        </span>
        {' – '}
        <span className="font-medium text-foreground">
          {Math.min(currentPage * pageSize, totalCount)}
        </span>
        {' of '}
        <span className="font-medium text-foreground">
          {totalCount}
        </span>
        {' items'}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
          className={cn(
            buttonClass,
            'border-border text-muted hover:border-brass/50 hover:text-brass',
          )}
        >
          <ChevronLeft size={17} />
        </button>

        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex h-10 min-w-6 items-center justify-center text-muted"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
              className={cn(
                buttonClass,
                currentPage === page
                  ? 'border-brass bg-brass text-background shadow-[0_0_18px_rgba(226,194,119,0.15)]'
                  : 'border-border text-muted hover:border-brass/50 hover:text-brass',
              )}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
          className={cn(
            buttonClass,
            'border-border text-muted hover:border-brass/50 hover:text-brass',
          )}
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </nav>
  )
}
