import type { Category, ProductsResponse } from '@/types/product'
import { request } from '@/api/client'

export interface ListParams {
  limit?: number
  skip?: number
}

function buildListQuery(params: ListParams): URLSearchParams {
  const query = new URLSearchParams()

  if (params.limit !== undefined) query.set('limit', String(params.limit))
  if (params.skip !== undefined) query.set('skip', String(params.skip))

  return query
}

export function getProducts(
  params: ListParams = {},
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  return request<ProductsResponse>(`/products?${buildListQuery(params)}`, signal)
}

export function getProductsByCategory(
  slug: string,
  params: ListParams = {},
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  return request<ProductsResponse>(
    `/products/category/${encodeURIComponent(slug)}?${buildListQuery(params)}`,
    signal,
  )
}

export function getCategories(signal?: AbortSignal): Promise<Category[]> {
  return request<Category[]>('/products/categories', signal)
}

export function searchProducts(
  q: string,
  params: ListParams = {},
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const query = buildListQuery(params)
  query.set('q', q)

  return request<ProductsResponse>(`/products/search?${query}`, signal)
}
