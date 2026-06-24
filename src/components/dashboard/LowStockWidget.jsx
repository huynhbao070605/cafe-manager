import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowRight } from 'lucide-react'

export default function LowStockWidget({ items }) {
  if (!items.length) {
    return (
      <div className="bg-cream-50 rounded-xl p-5 shadow-card">
        <h3 className="text-sm font-semibold text-cafe-700 mb-3">Cảnh Báo Kho</h3>
        <div className="flex items-center gap-2 text-green-600 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          Tất cả nguyên liệu đủ tồn kho
        </div>
      </div>
    )
  }

  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-cafe-700">Sắp Hết Hàng</h3>
        <Link to="/stock" className="text-xs text-cafe-500 hover:text-cafe-700 flex items-center gap-1 transition-colors">
          Xem kho <ArrowRight size={12} />
        </Link>
      </div>
      <div className="space-y-2">
        {items.slice(0, 5).map(item => (
          <div key={item.id} className="flex items-center justify-between py-2 border-b border-cream-200 last:border-0">
            <div className="flex items-center gap-2 min-w-0">
              <AlertTriangle size={14} className="text-amber-500 shrink-0" />
              <span className="text-sm text-cafe-700 truncate">{item.name}</span>
            </div>
            <div className="text-right shrink-0 ml-2">
              <span className="text-xs font-medium text-red-600">{item.quantity} {item.unit}</span>
              <span className="text-xs text-cafe-400 ml-1">/ {item.minQuantity}</span>
            </div>
          </div>
        ))}
        {items.length > 5 && (
          <p className="text-xs text-cafe-400 pt-1">+{items.length - 5} mặt hàng khác</p>
        )}
      </div>
    </div>
  )
}
