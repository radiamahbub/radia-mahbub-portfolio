
import api from './client'

export interface Skill {
  id: number
  name: string
  category?: string
  proficiency: 'learning' | 'familiar' | 'proficient' | 'advanced'
  proficiency_label: string
  icon: string | null
  description: string
  is_featured: boolean
}

export interface SkillCategory {
  id: number
  name: string
  slug: string
  description: string
  skills: Skill[]
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface SkillFilters {
  featured?: boolean
  category?: string
}

async function getResults<T>(
  url: string,
  page = 1,
  filters: SkillFilters = {},
): Promise<PaginatedResponse<T>> {
  const params: Record<string, string | number | boolean> = {
    page,
  }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  if (filters.category?.trim()) {
    params.category = filters.category.trim()
  }

  const response = await api.get<PaginatedResponse<T>>(url, {
    params,
  })

  return response.data
}

export async function getSkills(
  page = 1,
  filters: SkillFilters = {},
): Promise<PaginatedResponse<Skill>> {
  return getResults<Skill>('/skills/', page, filters)
}

export async function getSkillCategories(
  page = 1,
): Promise<PaginatedResponse<SkillCategory>> {
  return getResults<SkillCategory>('/skill-categories/', page)
}
