import { AlertTriangle, Info, CheckCircle, X } from 'lucide-react'
import { useState } from 'react'

export default function AlertBanner({ type = 'warning', children, dismissible = false }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  const styles = {
    warning: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-800', Icon: AlertTriangle, icon: 'text-amber-500' },
    info: { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-800', Icon: Info, icon: 'text-blue-500' },
    success: { bg: 'bg-green-50 border-green-200', text: 'text-green-800', Icon: CheckCircle, icon: 'text-green-500' },
    danger: { bg: 'bg-red-50 border-red-200', text: 'text-red-800', Icon: AlertTriangle, icon: 'text-red-500' },
  }
  const s = styles[type]
  return (
    <div className={`flex items-start gap-3 px-4 py-3 rounded-xl border ${s.bg} ${s.text}`}>
      <s.Icon size={18} className={`mt-0.5 shrink-0 ${s.icon}`} />
      <div className="flex-1 text-sm">{children}</div>
      {dismissible && (
        <button onClick={() => setDismissed(true)} className="shrink-0 opacity-60 hover:opacity-100">
          <X size={16} />
        </button>
      )}
    </div>
  )
}
