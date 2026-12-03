
import api from './client'

export interface Collection {
  id: number
  name: string
  slug: string
  description: string
  artwork_count: number
}

export interface Artwork {
  id: number
  title: string
  slug: string
  collection: string | null
  image: string
  alt_text: string
  medium: string
  medium_label: string
  dimensions: string
  year: number | null
  description: string
  is_featured: boolean
  created_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ArtworkFilters {
  collection?: string
  medium?: string
  featured?: boolean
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

export async function getArtworks(
  page = 1,
  filters: ArtworkFilters = {},
): Promise<PaginatedResponse<Artwork>> {
  const params: Record<string, string | boolean> = {}

  if (filters.collection) {
    params.collection = filters.collection
  }

  if (filters.medium) {
    params.medium = filters.medium
  }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  return getResults<Artwork>('/artworks/', page, params)
}

export async function getCollections(
  page = 1,
): Promise<PaginatedResponse<Collection>> {
  return getResults<Collection>('/collections/', page)
}
