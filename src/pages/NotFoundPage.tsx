import type { ReactElement } from 'react'
import { Link } from 'react-router'

export default function NotFoundPage(): ReactElement {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-4">
      <h1 className="text-3xl font-bold">404 – Page Not Found</h1>
      <Link to="/" className="mt-4 inline-block text-indigo-600 underline">
        Back to home
      </Link>
    </main>
  )
}
