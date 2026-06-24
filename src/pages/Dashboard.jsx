import { TrendingUp, ShoppingBag, Package, Users } from 'lucide-react'
import StatsCard from '../components/ui/StatsCard'
import RevenueChart from '../components/dashboard/RevenueChart'
import OrdersBarChart from '../components/dashboard/OrdersBarChart'
import LowStockWidget from '../components/dashboard/LowStockWidget'
import AlertBanner from '../components/ui/AlertBanner'
import { useOrders } from '../hooks/useOrders'
import { useStock } from '../hooks/useStock'
import { useEmployees } from '../hooks/useEmployees'

function formatMoney(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M₫`
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K₫`
  return `${n}₫`
}

export default function Dashboard() {
  const { todayRevenue, todayCount, yesterdayRevenue, chartData7 } = useOrders()
  const { lowStockItems } = useStock()
  const { activeEmployees } = useEmployees()

  const revDiff = yesterdayRevenue > 0
    ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue * 100).toFixed(1)
    : null

  return (
    <div className="space-y-5">
      {lowStockItems.length > 0 && (
        <AlertBanner type="warning" dismissible>
          <strong>{lowStockItems.length} nguyên liệu</strong> đang sắp hết — hãy kiểm tra kho để đặt hàng kịp thời.
        </AlertBanner>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Doanh Thu Hôm Nay"
          value={formatMoney(todayRevenue)}
          sub={revDiff ? `${revDiff > 0 ? '+' : ''}${revDiff}% so với hôm qua` : 'Chưa có dữ liệu hôm qua'}
          icon={TrendingUp}
          color="cafe"
        />
        <StatsCard
          label="Đơn Hàng Hôm Nay"
          value={todayCount}
          sub="Tổng số giao dịch"
          icon={ShoppingBag}
          color="amber"
        />
        <StatsCard
          label="Cảnh Báo Kho"
          value={lowStockItems.length}
          sub={lowStockItems.length === 0 ? 'Kho ổn định' : 'Cần bổ sung'}
          icon={Package}
          color={lowStockItems.length > 0 ? 'red' : 'green'}
        />
        <StatsCard
          label="Nhân Viên Đang Làm"
          value={activeEmployees.length}
          sub="Nhân viên hoạt động"
          icon={Users}
          color="blue"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RevenueChart data={chartData7} />
        <OrdersBarChart data={chartData7} />
      </div>

      {/* Low stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <LowStockWidget items={lowStockItems} />
        </div>
        <div className="lg:col-span-2 bg-cream-50 rounded-xl p-5 shadow-card">
          <h3 className="text-sm font-semibold text-cafe-700 mb-3">Hoạt Động Gần Đây</h3>
          <div className="space-y-3">
            {chartData7.slice().reverse().slice(0, 5).map(d => (
              <div key={d.date} className="flex items-center justify-between py-2 border-b border-cream-200 last:border-0">
                <div>
                  <p className="text-sm font-medium text-cafe-700">{d.date}</p>
                  <p className="text-xs text-cafe-400">{d.count} đơn hàng</p>
                </div>
                <p className="text-sm font-semibold text-cafe-600">{formatMoney(d.revenue)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
