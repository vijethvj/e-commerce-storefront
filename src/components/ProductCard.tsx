import { Link } from 'react-router'
import { formatPrice } from '@/utils/formatPrice'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="block rounded border border-slate-200 p-4 hover:shadow-md"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="aspect-square w-full object-cover"
      />
      <h2 className="mt-2 line-clamp-2 min-h-14 text-lg font-semibold text-slate-900">
        {product.title}
      </h2>
      <p className="text-slate-700">{formatPrice(product.price)}</p>
      <p className="text-sm text-slate-500">Rating: {product.rating}</p>
    </Link>
  )
}
