import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatDateLabel } from '../../utils/dateUtils'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-cafe-800 text-cream-100 text-xs px-3 py-2 rounded-lg shadow-lg">
      <p className="font-medium mb-1">{formatDateLabel(label)}</p>
      <p>{payload[0].value} đơn hàng</p>
    </div>
  )
}

export default function OrdersBarChart({ data }) {
  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card">
      <h3 className="text-sm font-semibold text-cafe-700 mb-4">Số Đơn Hàng 7 Ngày</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0e2c8" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#a0603a' }}
            tickFormatter={formatDateLabel}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#a0603a' }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
            width={30}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" fill="#d4956a" radius={[4, 4, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
