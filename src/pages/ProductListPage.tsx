import { getCategories, getProducts, getProductsByCategory, searchProducts } from '@/api/products'
import { ProductCard } from '@/components/ProductCard'
import { ProductCardSkeleton } from '@/components/ProductCardSkeleton'
import { ErrorMessage } from '@/components/ErrorMessage'

import type { Product, Category, ProductsResponse } from '@/types/product'
import { useEffect, useState } from 'react'

import { useSearchParams } from 'react-router'
import { parsePage } from '@/utils/parsePage'

import { Pagination } from '@/components/Pagination'
import { CategoryFilter } from '@/components/CategoryFilter'

import { SearchBar } from '@/components/SearchBar'

import { SortSelect } from '@/components/SortSelect'
import { parseSort } from '@/utils/sortOptions'

const PAGE_SIZE = 12

export function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parsePage(searchParams.get('page'))
  const category = searchParams.get('category') ?? ''
  const q = searchParams.get('q') ?? ''
  const skip = (page - 1) * PAGE_SIZE

  const sort = parseSort(searchParams.get('sort'))
  const { sortBy, order } = sort

  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const controller = new AbortController()

    getCategories(controller.signal)
      .then(setCategories)
      .catch(() => {
        // Non-critical : the filter just shows "All Categories" if this fails.
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setIsLoading(true)
      setError(null)

      try {
        const params = { limit: PAGE_SIZE, skip, sortBy, order }
        let data: ProductsResponse
        if (q) {
          data = await searchProducts(q, params, controller.signal)
        } else if (category) {
          data = await getProductsByCategory(category, params, controller.signal)
        } else {
          data = await getProducts(params, controller.signal)
        }
        setProducts(data.products)
        setTotal(data.total)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [q, category, sortBy, order, skip, retryCount])

  function updateSearchParams(changes: Record<string, string | null>) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(changes).forEach(([key, value]) => {
        if (value === null || value === '') {
          next.delete(key)
        } else {
          next.set(key, value)
        }
      })
      return next
    })
  }

  function handleRetry() {
    setRetryCount((count) => count + 1)
  }

  function handlePageChange(newPage: number) {
    updateSearchParams({ page: newPage === 1 ? null : String(newPage) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCategoryChange(slug: string) {
    updateSearchParams({ category: slug, q: null, page: null })
  }

  function handleSearch(text: string) {
    updateSearchParams({ q: text, category: null, page: null })
  }

  function handleSortChange(value: string) {
    updateSearchParams({ sort: value, page: null })
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">Products</h1>

      <div className="mt-4 flex flex-wrap items-end gap-4">
        <CategoryFilter categories={categories} value={category} onChange={handleCategoryChange} />
      </div>

      <SortSelect value={sort.value} onChange={handleSortChange} />

      <SearchBar value={q} onSearch={handleSearch} />

      {isLoading && (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 12 }, (_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))}
        </ul>
      )}

      {error && <ErrorMessage message={error} onRetry={handleRetry} />}

      {!isLoading && !error && (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}

      {!isLoading && !error && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
      )}
    </main>
  )
}
