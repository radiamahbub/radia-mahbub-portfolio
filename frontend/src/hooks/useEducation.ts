
import { useQuery } from '@tanstack/react-query'

import {
  getEducation,
  getCertifications,
  type EducationFilters,
  type CertificationFilters,
} from '@/api/education'

export function useEducation(
  page = 1,
  filters: EducationFilters = {},
) {
  return useQuery({
    queryKey: ['education', page, filters],
    queryFn: () => getEducation(page, filters),
    placeholderData: (previousData) => previousData,
  })
}

export function useCertifications(
  page = 1,
  filters: CertificationFilters = {},
) {
  return useQuery({
    queryKey: ['certifications', page, filters],
    queryFn: () => getCertifications(page, filters),
    placeholderData: (previousData) => previousData,
  })
}
