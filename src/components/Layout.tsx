import { Outlet } from 'react-router'
import { Header } from '@/components/Header'

export function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
