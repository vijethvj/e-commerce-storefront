import { SORT_OPTIONS } from '@/utils/sortOptions'

interface SortSelectProps {
  value: string
  onChange: (value: string) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex w-full flex-col gap-1 sm:w-72">
      <label htmlFor="sort-select" className="text-sm font-medium text-slate-700">
        Sort by
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
