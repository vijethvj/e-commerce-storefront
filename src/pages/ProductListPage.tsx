import { getProducts } from '@/api/products'
import { ProductCard } from '@/components/ProductCard'
import { ProductCardSkeleton } from '@/components/ProductCardSkeleton'
import { ErrorMessage } from '@/components/ErrorMessage'

import type { Product } from '@/types/product'
import { useEffect, useState } from 'react'

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const data = await getProducts(controller.signal)
        setProducts(data.products)
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [retryCount])

  function handleRetry() {
    setError(null)
    setIsLoading(true)
    setRetryCount((count) => count + 1)
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">Products</h1>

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
