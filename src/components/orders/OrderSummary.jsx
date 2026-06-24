import { ShoppingBag, TrendingUp, CreditCard } from 'lucide-react'

function fmt(n) {
  return n.toLocaleString('vi-VN') + '₫'
}

export default function OrderSummary({ orders, dateLabel }) {
  const total = orders.reduce((s, o) => s + Number(o.totalAmount), 0)
  const avgOrder = orders.length ? Math.round(total / orders.length) : 0
  const byMethod = orders.reduce((acc, o) => {
    acc[o.paymentMethod] = (acc[o.paymentMethod] || 0) + Number(o.totalAmount)
    return acc
  }, {})

  const methodLabels = { cash: 'Tiền Mặt', transfer: 'CK', card: 'Thẻ' }

  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="bg-cream-50 rounded-xl p-4 shadow-card flex items-center gap-3">
        <div className="p-2 bg-cafe-100 rounded-lg">
          <ShoppingBag size={18} className="text-cafe-600" />
        </div>
        <div>
          <p className="text-xs text-cafe-400">{dateLabel}</p>
          <p className="text-lg font-bold text-cafe-800">{orders.length} đơn</p>
        </div>
      </div>
      <div className="bg-cream-50 rounded-xl p-4 shadow-card flex items-center gap-3">
        <div className="p-2 bg-green-100 rounded-lg">
          <TrendingUp size={18} className="text-green-600" />
        </div>
        <div>
          <p className="text-xs text-cafe-400">Doanh Thu</p>
          <p className="text-lg font-bold text-cafe-800">{fmt(total)}</p>
        </div>
      </div>
      <div className="bg-cream-50 rounded-xl p-4 shadow-card flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <CreditCard size={18} className="text-blue-600" />
        </div>
        <div>
          <p className="text-xs text-cafe-400">Trung Bình / Đơn</p>
          <p className="text-lg font-bold text-cafe-800">{fmt(avgOrder)}</p>
        </div>
      </div>
    </div>
  )
}
