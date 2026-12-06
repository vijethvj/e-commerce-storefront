import { Link } from 'react-router'

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="text-center">
        <h1 className="mb-6 text-4xl font-bold text-indigo-600">
          Hello, Storefront 👋
        </h1>
        <p className="mb-6 text-lg text-slate-700">
          A portfolio e-commerce app built with React, TypeScript and Tailwind.
        </p>
        <nav className="flex gap-4 justify-center">
          <Link
            to="/products"
            className="rounded bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
          >
            Browse Products
          </Link>
          <Link
            to="/cart"
            className="rounded bg-slate-300 px-4 py-2 font-semibold text-slate-900 hover:bg-slate-400"
          >
            View Cart
          </Link>
        </nav>
      </div>
    </main>
  )
}