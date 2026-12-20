import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Drawer } from '@mui/material'
import Sidebar from '../components/layout/Sidebar'
import Topbar from '../components/layout/Topbar'
import PageTransition from '../components/layout/PageTransition'

// Sidebar + top bar stay on screen; only the page content changes
export default function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen">
      {/* Fixed sidebar on desktop; below 900px the same sidebar opens in a drawer */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 min-[900px]:block">
        <Sidebar />
      </aside>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{ paper: { sx: { width: 240, backgroundColor: 'var(--sidebar-bg)' } } }}
      >
        <Sidebar onNavigate={() => setDrawerOpen(false)} />
      </Drawer>

      <div className="flex min-h-screen flex-col min-[900px]:ml-60">
        <Topbar onMenuClick={() => setDrawerOpen(true)} />
        <main className="w-full flex-1 p-4 min-[900px]:p-7">
          <PageTransition key={pathname}>
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  )
}
