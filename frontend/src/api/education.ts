
import api from './client'

export interface Education {
  id: number
  institution: string
  institution_url: string | null
  degree: string
  field_of_study: string
  location: string
  start_date: string
  end_date: string | null
  grade: string
  description: string
  is_featured: boolean
  created_at: string
}

export interface Certification {
  id: number
  title: string
  issuer: string
  issued_on: string | null
  expires_on: string | null
  validity_status: string
  credential_id: string
  certificate_preview: string | null
  description: string
  is_featured: boolean
  created_at: string
}

export interface EducationFilters {
  featured?: boolean
}

export interface CertificationFilters {
  featured?: boolean
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

async function getResults<T>(
  url: string,
  page = 1,
  filters: EducationFilters | CertificationFilters = {},
): Promise<PaginatedResponse<T>> {
  const params: Record<string, string | number | boolean> = { page }

  if (filters.featured !== undefined) {
    params.featured = filters.featured
  }

  const response = await api.get<PaginatedResponse<T>>(url, {
    params,
  })

  return response.data
}

export async function getEducation(
  page = 1,
  filters: EducationFilters = {},
): Promise<PaginatedResponse<Education>> {
  return getResults<Education>('/education/', page, filters)
}

export async function getCertifications(
  page = 1,
  filters: CertificationFilters = {},
): Promise<PaginatedResponse<Certification>> {
  return getResults<Certification>(
    '/certifications/',
    page,
    filters,
  )
}
