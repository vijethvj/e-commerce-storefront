interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div role="alert" className="mt-4 rounded border border-red-200 bg-red-50 p-4">
      <p className="text-red-700">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 rounded bg-red-600 px-3 py-2 font-medium text-white hover:bg-red-700"
      >
        Retry
      </button>
    </div>
  )
}
