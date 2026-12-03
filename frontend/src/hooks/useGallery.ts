
import { useQuery } from '@tanstack/react-query'

import {
  getArtworks,
  getCollections,
  type ArtworkFilters,
} from '@/api/gallery'

export function useArtworks(
  page = 1,
  filters: ArtworkFilters = {},
) {
  return useQuery({
    queryKey: ['artworks', 'list', page, filters],
    queryFn: () => getArtworks(page, filters),
    placeholderData: (previousData) => previousData,
  })
}

export function useCollections(page = 1) {
  return useQuery({
    queryKey: ['collections', page],
    queryFn: () => getCollections(page),
    placeholderData: (previousData) => previousData,
  })
}
