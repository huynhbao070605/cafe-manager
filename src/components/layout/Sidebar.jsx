import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, ClipboardList, BookOpen, Users, Coffee, X } from 'lucide-react'

const nav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tổng Quan' },
  { to: '/orders', icon: ClipboardList, label: 'Đơn Hàng' },
  { to: '/stock', icon: Package, label: 'Kho Nguyên Liệu' },
  { to: '/recipes', icon: BookOpen, label: 'Công Thức' },
  { to: '/employees', icon: Users, label: 'Nhân Viên' },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay on mobile */}
      {open && (
        <div className="fixed inset-0 bg-cafe-900/40 z-20 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed top-0 left-0 h-full z-30 flex flex-col
        bg-cafe-800 text-cream-100 w-64 transition-transform duration-200
        lg:static lg:translate-x-0 lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-cafe-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cafe-600 rounded-xl">
              <Coffee size={20} className="text-cream-200" />
            </div>
            <div>
              <p className="font-bold text-cream-50 text-sm leading-none">Cafe Manager</p>
              <p className="text-xs text-cafe-300 mt-0.5">Quản lý quán cafe</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-1 rounded hover:bg-cafe-700 text-cafe-300">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
          {nav.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-cafe-600 text-cream-50'
                    : 'text-cafe-300 hover:bg-cafe-700 hover:text-cream-100'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-cafe-700">
          <p className="text-xs text-cafe-400">© 2026 Cafe Manager</p>
        </div>
      </aside>
    </>
  )
}
