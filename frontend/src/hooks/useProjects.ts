
import { useQuery } from '@tanstack/react-query'

import {
  getProjects,
  getProjectBySlug,
  type ProjectFilters,
} from '@/api/projects'

export function useProjects(
  page = 1,
  filters: ProjectFilters = {},
) {
  return useQuery({
    queryKey: ['projects', 'list', page, filters],
    queryFn: () => getProjects(page, filters),
    placeholderData: (previousData) => previousData,
  })
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: ['projects', 'detail', slug],
    queryFn: () => getProjectBySlug(slug),
    enabled: Boolean(slug),
  })
}
