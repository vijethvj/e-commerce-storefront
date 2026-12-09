import { useDebounce } from '@/hooks/useDebounce'
import { useEffect, useEffectEvent, useState } from 'react'

interface SearchBarProps {
  value: string
  onSearch: (text: string) => void
}

export function SearchBar({ value, onSearch }: SearchBarProps) {
  const [text, setText] = useState(value)
  const [prevValue, setPrevValue] = useState(value)

  //the url changes from outside (Back button, Category picked): show it in the input
  if (value !== prevValue) {
    setPrevValue(value)
    setText(value)
  }

  const debouncedText = useDebounce(text)

  const handleDebouncedChange = useEffectEvent((next: string) => {
    const trimmed = next.trim()
    if (trimmed !== value) onSearch(trimmed)
  })

  useEffect(() => {
    handleDebouncedChange(debouncedText)
  }, [debouncedText])

  return (
    <div role="search" className="flex flex-col gap-1">
      <label htmlFor="product-search" className="text-sm font-medium text-slate-700">
        Search
      </label>
      <input
        id="product-search"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Search Products..."
        autoComplete="off"
        className="w-64 rounded border border-slate-300 px-3 py-2 text-slate-900"
      />
    </div>
  )
}
