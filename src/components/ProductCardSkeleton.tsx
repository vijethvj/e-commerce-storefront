export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded border border-slate-200 p-4" aria-hidden="true">
      <div className="aspect-square w-full rounded bg-slate-200" />
      <div className="mt-2 h-5 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/3 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/4 rounded bg-slate-200" />
    </div>
  )
}
