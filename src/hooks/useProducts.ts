import { useEffect, useState } from 'react'
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
  type ListParams,
  type SortField,
  type SortOrder,
} from '@/api/products'
import type { Product, ProductsResponse } from '@/types/product'

export interface ProductQuery {
  q: string
  category: string
  sortBy?: SortField
  order?: SortOrder
  page: number
  pageSize: number
}

function fetchProductList(
  q: string,
  category: string,
  params: ListParams,
  signal: AbortSignal,
): Promise<ProductsResponse> {
  if (q) return searchProducts(q, params, signal)
  if (category) return getProductsByCategory(category, params, signal)
  return getProducts(params, signal)
}

export function useProducts({ q, category, sortBy, order, page, pageSize }: ProductQuery) {
  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const skip = (page - 1) * pageSize

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await fetchProductList(
          q,
          category,
          { limit: pageSize, skip, sortBy, order },
          controller.signal,
        )
        setProducts(data.products)
        setTotal(data.total)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    load()

    return () => controller.abort()
  }, [q, category, sortBy, order, pageSize, skip, retryCount])

  function retry() {
    setRetryCount((count) => count + 1)
  }

  return {
    products,
    total,
    totalPages: Math.ceil(total / pageSize),
    isLoading,
    error,
    retry,
  }
}
