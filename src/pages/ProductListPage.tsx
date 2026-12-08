import { getProducts } from '@/api/products'
import { ProductCard } from '@/components/ProductCard'
import { ProductCardSkeleton } from '@/components/ProductCardSkeleton'
import { ErrorMessage } from '@/components/ErrorMessage'

import type { Product } from '@/types/product'
import { useEffect, useState } from 'react'

import { useSearchParams } from 'react-router'
import { parsePage } from '@/utils/parsePage'

const PAGE_SIZE = 12

export function ProductListPage() {
  const [searchParams] = useSearchParams()
  const page = parsePage(searchParams.get('page'))
  const skip = (page - 1) * PAGE_SIZE

  const [products, setProducts] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getProducts({ limit: PAGE_SIZE, skip}, controller.signal)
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
  }, [skip, retryCount])

  function handleRetry() {
    setRetryCount((count) => count + 1)
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">Products</h1>
      
      {totalPages > 0 && (
        <p className='mt-1 text-sm text-stale-500'>
          Page {page} of {totalPages}
        </p>
      )}

      {isLoading && (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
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
    </main>
  )
}