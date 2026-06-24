import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatDateLabel } from '../../utils/dateUtils'

function formatK(val) {
  if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K`
  return val
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-cafe-800 text-cream-100 text-xs px-3 py-2 rounded-lg shadow-lg">
      <p className="font-medium mb-1">{formatDateLabel(label)}</p>
      <p>{payload[0].value.toLocaleString('vi-VN')}₫</p>
    </div>
  )
}

export default function RevenueChart({ data }) {
  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card">
      <h3 className="text-sm font-semibold text-cafe-700 mb-4">Doanh Thu 7 Ngày</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#c07848" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#c07848" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0e2c8" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#a0603a' }}
            tickFormatter={formatDateLabel}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#a0603a' }}
            tickFormatter={formatK}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#c07848"
            strokeWidth={2}
            fill="url(#revenueGrad)"
            dot={{ r: 3, fill: '#c07848', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#c07848' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
