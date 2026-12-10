import { useSearchParams } from 'react-router'
import { CategoryFilter } from '@/components/CategoryFilter'
import { ErrorMessage } from '@/components/ErrorMessage'
import { Pagination } from '@/components/Pagination'
import { ProductCard } from '@/components/ProductCard'
import { ProductCardSkeleton } from '@/components/ProductCardSkeleton'
import { SearchBar } from '@/components/SearchBar'
import { SortSelect } from '@/components/SortSelect'
import { useCategories } from '@/hooks/useCategories'
import { useProducts } from '@/hooks/useProducts'
import { parsePage } from '@/utils/parsePage'
import { parseSort } from '@/utils/sortOptions'

const PAGE_SIZE = 12

export function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parsePage(searchParams.get('page'))
  const category = searchParams.get('category') ?? ''
  const q = searchParams.get('q') ?? ''
  const sort = parseSort(searchParams.get('sort'))

  const categories = useCategories()
  const { products, totalPages, isLoading, error, retry } = useProducts({
    q,
    category,
    sortBy: sort.sortBy,
    order: sort.order,
    page,
    pageSize: PAGE_SIZE,
  })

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

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">Products</h1>

      <div className="mt-4 flex flex-wrap items-end gap-4">
        <SearchBar value={q} onSearch={handleSearch} />
        <CategoryFilter categories={categories} value={category} onChange={handleCategoryChange} />
        <SortSelect value={sort.value} onChange={handleSortChange} />
      </div>

      {isLoading && (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <li key={index}>
              <ProductCardSkeleton />
            </li>
          ))}
        </ul>
      )}

      {error && <ErrorMessage message={error} onRetry={retry} />}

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
