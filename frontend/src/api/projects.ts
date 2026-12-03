
import api from './client'

export interface ProjectImage {
  id: number
  image: string
  caption: string
  alt_text: string
}

export interface Project {
  id: number
  title: string
  slug: string
  summary: string
  cover_image: string | null
  status: 'COMPLETED' | 'IN_PROGRESS' | 'CONCEPT'
  technologies: string[]
  is_featured: boolean
  live_url: string | null
  repo_url: string | null
}

export interface ProjectDetail extends Project {
  problem: string
  solution: string
  outcome: string
  features: string
  feature_list: string[]
  role: string
  started_on: string | null
  completed_on: string | null
  images: ProjectImage[]
  created_at: string
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface ProjectFilters {
  featured?: boolean
  status?: Project['status']
  technology?: string
}

export async function getProjects(
  page = 1,
  filters: ProjectFilters = {},
): Promise<PaginatedResponse<Project>> {
  const params: Record<string, string | number | boolean> = {
    page,
  }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  if (filters.status) {
    params.status = filters.status
  }

  if (filters.technology?.trim()) {
    params.technology = filters.technology.trim()
  }

  const response = await api.get<PaginatedResponse<Project>>(
    '/projects/',
    { params },
  )

  return response.data
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectDetail> {
  const response = await api.get<ProjectDetail>(
    `/projects/${slug}/`,
  )

  return response.data
}
