import { Menu, Bell, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'
import { useOrders } from '../../hooks/useOrders'
import { useStock } from '../../hooks/useStock'

export default function TopBar({ onMenuClick, title }) {
  const { todayCount } = useOrders()
  const { lowStockItems } = useStock()
  const dateStr = format(new Date(), "EEEE, dd/MM/yyyy", { locale: vi })

  return (
    <header className="sticky top-0 z-10 bg-cream-50/80 backdrop-blur-md border-b border-cream-300 px-4 lg:px-6 py-3 flex items-center gap-4">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-cream-200 text-cafe-500 transition-colors"
      >
        <Menu size={20} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-cafe-800 truncate">{title}</h1>
        <p className="text-xs text-cafe-400 flex items-center gap-1 mt-0.5">
          <Calendar size={11} />
          {dateStr}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button className="p-2 rounded-lg hover:bg-cream-200 text-cafe-500 transition-colors relative">
            <Bell size={20} />
            {lowStockItems.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-cream-200 rounded-lg text-xs text-cafe-600">
          <span className="font-medium">{todayCount} đơn hôm nay</span>
        </div>
      </div>
    </header>
  )
}
