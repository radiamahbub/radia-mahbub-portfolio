
import { useQuery } from '@tanstack/react-query'
import {
  getSkills,
  getSkillCategories,
  type SkillFilters,
} from '@/api/skills'

export function useSkills(page = 1, filters: SkillFilters = {}) {
  return useQuery({
    queryKey: ['skills', page, filters],
    queryFn: () => getSkills(page, filters),
    placeholderData: (previousData) => previousData,
  })
}

export function useSkillCategories(page = 1) {
  return useQuery({
    queryKey: ['skill-categories', page],
    queryFn: () => getSkillCategories(page),
    placeholderData: (previousData) => previousData,
  })
}
