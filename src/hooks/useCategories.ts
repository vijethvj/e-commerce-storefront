import { useEffect, useState } from 'react'
import { getCategories } from '@/api/products'
import type { Category } from '@/types/product'

export function useCategories(): Category[] {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const controller = new AbortController()

    getCategories(controller.signal)
      .then(setCategories)
      .catch(() => {
        // Non-critical: the filter just shows "All categories" if this fails.
      })

    return () => controller.abort()
  }, [])

  return categories
}
