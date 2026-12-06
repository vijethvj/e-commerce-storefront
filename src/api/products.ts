import type { ProductsResponse } from '@/types/product'
import { request } from '@/api/client'

export function getProducts(signal: AbortSignal): Promise<ProductsResponse> {
  return request<ProductsResponse>('/products', signal)
}
