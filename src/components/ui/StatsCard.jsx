export default function StatsCard({ label, value, sub, icon: Icon, color = 'cafe' }) {
  const colorMap = {
    cafe: 'bg-cafe-100 text-cafe-600',
    green: 'bg-green-100 text-green-600',
    amber: 'bg-amber-100 text-amber-600',
    red: 'bg-red-100 text-red-600',
    blue: 'bg-blue-100 text-blue-600',
  }
  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card flex items-start gap-4">
      {Icon && (
        <div className={`p-2.5 rounded-lg ${colorMap[color]}`}>
          <Icon size={20} />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-cafe-400 uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-semibold text-cafe-800 leading-none">{value}</p>
        {sub && <p className="text-xs text-cafe-400 mt-1">{sub}</p>}
      </div>
    </div>
  )
}
