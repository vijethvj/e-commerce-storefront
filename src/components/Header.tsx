import type { ReactElement } from 'react'
import { Link, NavLink } from 'react-router'

export function Header(): ReactElement {
  return (
    <header className="border-b border-slate-200 px-4 py-4">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between"
      >
        <Link to="/" className="text-xl font-bold text-slate-900">
          Storefront
        </Link>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `rounded px-3 py-2 font-medium ${
              isActive ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          Cart
        </NavLink>
      </nav>
    </header>
  )
}
