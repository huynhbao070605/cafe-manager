import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'

const pageTitles = {
  '/dashboard': 'Tổng Quan',
  '/orders': 'Quản Lý Đơn Hàng',
  '/stock': 'Kho Nguyên Liệu',
  '/recipes': 'Công Thức Pha Chế',
  '/employees': 'Quản Lý Nhân Viên',
}

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()
  const title = pageTitles[pathname] || 'Cafe Manager'

  return (
    <div className="flex h-screen overflow-hidden bg-cream-200">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 scrollbar-thin">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
