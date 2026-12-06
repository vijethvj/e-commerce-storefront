import type { Product, ProductsResponse } from '@/types/product'
import { useEffect, useState } from 'react'

export default function ProductListPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/products`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with Status ${response.status}`)
        }

        const data: ProductsResponse = await response.json()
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
  }, [])

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">Products</h1>
      {isLoading && <p className="mt-4">Loading...</p>}
      {error && (
        <p role="alert" className="mt-4 text-red-600">
          {error}
        </p>
      )}
      {!isLoading && !error && (
        <ul className="mt-4 list-disc pl-6">
          {products.map((product) => (
            <li key={product.id}>{product.title}</li>
          ))}
        </ul>
      )}
    </main>
  )
}
