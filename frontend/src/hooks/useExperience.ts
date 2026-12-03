
import { useQuery } from '@tanstack/react-query'

import {
  getExperience,
  type ExperienceFilters,
} from '@/api/experience'

export function useExperience(
  page = 1,
  filters: ExperienceFilters = {},
) {
  return useQuery({
    queryKey: ['experience', page, filters],
    queryFn: () => getExperience(page, filters),
    placeholderData: (previousData) => previousData,
  })
}
