import { useState } from 'react'
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react'
import { format, parseISO, subDays, addDays } from 'date-fns'
import { vi } from 'date-fns/locale'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import OrderForm from '../components/orders/OrderForm'
import OrderTable from '../components/orders/OrderTable'
import OrderSummary from '../components/orders/OrderSummary'
import { useOrders } from '../hooks/useOrders'
import { useRecipes } from '../hooks/useRecipes'
import { today } from '../utils/dateUtils'

export default function OrdersPage() {
  const { getOrdersForDate, addOrder, deleteOrder } = useOrders()
  const { recipes } = useRecipes()
  const [showAdd, setShowAdd] = useState(false)
  const [selectedDate, setSelectedDate] = useState(today())

  const orders = getOrdersForDate(selectedDate)

  const prevDay = () => setSelectedDate(format(subDays(parseISO(selectedDate), 1), 'yyyy-MM-dd'))
  const nextDay = () => setSelectedDate(format(addDays(parseISO(selectedDate), 1), 'yyyy-MM-dd'))

  const dateLabel = format(parseISO(selectedDate), "EEEE, dd/MM/yyyy", { locale: vi })

  return (
    <div className="space-y-4">
      {/* Date nav */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button onClick={prevDay} className="p-2 rounded-lg hover:bg-cream-300 text-cafe-600 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
          <button
            onClick={nextDay}
            disabled={selectedDate >= today()}
            className="p-2 rounded-lg hover:bg-cream-300 text-cafe-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight size={18} />
          </button>
          <button
            onClick={() => setSelectedDate(today())}
            className="px-3 py-1.5 text-xs font-medium bg-cafe-100 text-cafe-600 rounded-lg hover:bg-cafe-200 transition-colors"
          >
            Hôm nay
          </button>
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Thêm Đơn
        </Button>
      </div>

      <OrderSummary orders={orders} dateLabel={dateLabel} />

      <OrderTable orders={orders} onDelete={deleteOrder} />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Thêm Đơn Hàng" size="lg">
        <OrderForm
          onSave={addOrder}
          onClose={() => setShowAdd(false)}
          recipes={recipes}
        />
      </Modal>
    </div>
  )
}
