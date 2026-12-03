
import { useQuery } from '@tanstack/react-query'

import {
  getBlogPosts,
  getBlogPostBySlug,
  getBlogCategories,
  getBlogTags,
  type BlogPostFilters,
} from '@/api/blog'

export function useBlogPosts(
  page = 1,
  filters: BlogPostFilters = {},
) {
  const normalizedFilters = {
    category: filters.category || undefined,
    tag: filters.tag || undefined,
    featured: filters.featured,
    q: filters.q?.trim() || undefined,
  }

  return useQuery({
    queryKey: ['blog-posts', 'list', page, normalizedFilters],
    queryFn: () => getBlogPosts(page, normalizedFilters),
    placeholderData: (previousData) => previousData,
  })
}

export function useBlogPost(slug: string) {
  return useQuery({
    queryKey: ['blog-posts', 'detail', slug],
    queryFn: () => getBlogPostBySlug(slug),
    enabled: Boolean(slug),
  })
}

export function useBlogCategories(page = 1) {
  return useQuery({
    queryKey: ['blog-categories', page],
    queryFn: () => getBlogCategories(page),
    placeholderData: (previousData) => previousData,
  })
}

export function useBlogTags(page = 1) {
  return useQuery({
    queryKey: ['blog-tags', page],
    queryFn: () => getBlogTags(page),
    placeholderData: (previousData) => previousData,
  })
}
