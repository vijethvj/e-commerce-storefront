import type { Category } from '@/types/product'

interface CategoryFilterProps {
  categories: Category[]
  value: string
  onChange: (slug: string) => void
}

export function CategoryFilter({ categories, value, onChange }: CategoryFilterProps) {
  return (
    <div className="flex w-full flex-col gap-1 sm:w-72">
      <label htmlFor="category-filter" className="text-sm font-medium text-slate-700">
        Category
      </label>
      <select
        id="category-filter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900"
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  )
}
