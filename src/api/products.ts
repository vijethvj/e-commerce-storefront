import type { ProductsResponse } from '@/types/product'
import { request } from '@/api/client'

export interface ListParams {
  limit?: number
  skip?: number
}

export function getProducts(
  params: ListParams = {},
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const query = new URLSearchParams()

  if (params.limit !== undefined) query.set('limit', String(params.limit))
  if (params.skip !== undefined) query.set('skip', String(params.skip))

  return request<ProductsResponse>(`/products?${query.toString()}`, signal)
}
