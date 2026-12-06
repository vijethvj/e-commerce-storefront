import type { ReactElement } from 'react'
import { Outlet } from 'react-router'
import { Header } from '@/components/Header'

export function Layout(): ReactElement {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
