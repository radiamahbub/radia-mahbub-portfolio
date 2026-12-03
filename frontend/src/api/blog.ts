
import api from './client'

export interface BlogCategory {
  id: number
  name: string
  slug: string
  description: string
  post_count: number
}

export interface BlogTag {
  id: number
  name: string
  slug: string
  post_count: number
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  category: string | null
  tags: string[]
  cover_image: string | null
  cover_alt_text: string
  published_at: string
  is_featured: boolean
  reading_time: number
}

export interface BlogPostDetail extends BlogPost {
  content: string
  seo_title: string
  seo_description: string
  created_at: string
  updated_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface BlogPostFilters {
  category?: string
  tag?: string
  featured?: boolean
  q?: string
}

async function getResults<T>(
  url: string,
  page = 1,
  params: Record<string, string | number | boolean> = {},
): Promise<PaginatedResponse<T>> {
  const response = await api.get<PaginatedResponse<T>>(url, {
    params: {
      page,
      ...params,
    },
  })

  return response.data
}

export async function getBlogPosts(
  page = 1,
  filters: BlogPostFilters = {},
): Promise<PaginatedResponse<BlogPost>> {
  const params: Record<string, string | boolean> = {}

  if (filters.category) {
    params.category = filters.category
  }

  if (filters.tag) {
    params.tag = filters.tag
  }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  if (filters.q?.trim()) {
    params.q = filters.q.trim()
  }

  return getResults<BlogPost>('/blog/posts/', page, params)
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPostDetail> {
  const response = await api.get<BlogPostDetail>(
    `/blog/posts/${encodeURIComponent(slug)}/`,
  )

  return response.data
}

export async function getBlogCategories(
  page = 1,
): Promise<PaginatedResponse<BlogCategory>> {
  return getResults<BlogCategory>('/blog/categories/', page)
}

export async function getBlogTags(
  page = 1,
): Promise<PaginatedResponse<BlogTag>> {
  return getResults<BlogTag>('/blog/tags/', page)
}
