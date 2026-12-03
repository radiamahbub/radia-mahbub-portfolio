
import api from './client'

export interface Experience {
  id: number
  role: string
  organization: string
  organization_url: string | null
  experience_type: string
  experience_type_label: string
  location: string
  description: string
  responsibilities: string
  responsibility_list: string[]
  achievements: string
  achievement_list: string[]
  technologies: string[]
  start_date: string
  end_date: string | null
  is_current: boolean
  is_featured: boolean
  created_at: string
}

export interface ExperienceFilters {
  featured?: boolean
  type?: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export async function getExperience(
  page = 1,
  filters: ExperienceFilters = {},
): Promise<PaginatedResponse<Experience>> {
  const params: Record<string, string | number | boolean> = { page }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  if (filters.type?.trim()) {
    params.type = filters.type.trim()
  }

  const response = await api.get<PaginatedResponse<Experience>>(
    '/experience/',
    { params },
  )

  return response.data
}
