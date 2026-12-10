import type { SortField, SortOrder } from '@/api/products'

export interface SortOption {
  value: string
  label: string
  sortBy?: SortField
  order?: SortOrder
}

export const SORT_OPTIONS: readonly SortOption[] = [
  { value: '', label: 'Relevance' },
  { value: 'price-asc', label: 'Price: low to high', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Price: high to low', sortBy: 'price', order: 'desc' },
  { value: 'rating-desc', label: 'Top rated', sortBy: 'rating', order: 'desc' },
  { value: 'title-asc', label: 'Name: A to Z', sortBy: 'title', order: 'asc' },
]

export function parseSort(value: string | null): SortOption {
  return SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0]
}
