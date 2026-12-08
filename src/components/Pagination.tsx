interface PaginationProps {
    page: number
    totalPages: number
    onPageChange: (page: number) => void
}

export function Pagination({page, totalPages, onPageChange}: PaginationProps) {
    const isFirstPage = page <= 1
    const isLastPage = page >= totalPages

    return (
        <nav aria-label="pagination" className="mt-8 flex items-center justify-center gap-4">
            <button 
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={isFirstPage}
                className="rounded border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
            >
                Previous
            </button>

            <p className="text-sm text-slate-600">
                Page {page} of {totalPages}
            </p>

            <button 
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={isLastPage}
                className="rounded border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
            >
                Next
            </button>
        </nav>
    )
}