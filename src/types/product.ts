export interface Product {
  id: number
  title: string
  price: number
  thumbnail: string
  rating: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface Category {
  slug: string
  name: string
  url: string
}
