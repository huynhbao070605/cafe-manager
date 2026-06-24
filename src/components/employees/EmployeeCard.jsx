import { Phone, Mail, Edit2, Trash2, Calendar } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

const roleColors = {
  'Trưởng Ca': 'amber',
  'Quản Lý': 'red',
  'Barista': 'blue',
  'Thu Ngân': 'green',
  'Phục Vụ': 'brown',
  'Bếp': 'purple',
}

export default function EmployeeCard({ employee, onEdit, onDelete }) {
  const initials = employee.name.split(' ').map(w => w[0]).slice(-2).join('').toUpperCase()

  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cafe-200 flex items-center justify-center text-cafe-700 font-bold text-sm shrink-0">
            {initials}
          </div>
          <div>
            <p className="font-semibold text-cafe-800 text-sm">{employee.name}</p>
            <Badge color={roleColors[employee.role] || 'brown'} className="mt-0.5">{employee.role}</Badge>
          </div>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" onClick={() => onEdit(employee)}><Edit2 size={14} /></Button>
          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600" onClick={() => onDelete(employee.id)}>
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      <div className="space-y-1 text-xs text-cafe-500">
        {employee.phone && (
          <div className="flex items-center gap-2"><Phone size={12} />{employee.phone}</div>
        )}
        {employee.email && (
          <div className="flex items-center gap-2"><Mail size={12} />{employee.email}</div>
        )}
        {employee.startDate && (
          <div className="flex items-center gap-2">
            <Calendar size={12} />
            Từ {employee.startDate.split('-').reverse().join('/')}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs pt-2 border-t border-cream-200">
        <span className={`flex items-center gap-1 ${employee.active ? 'text-green-600' : 'text-cafe-400'}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${employee.active ? 'bg-green-500' : 'bg-cafe-300'}`} />
          {employee.active ? 'Đang làm việc' : 'Nghỉ việc'}
        </span>
        <span className="text-cafe-400">
          {employee.tasks?.filter(t => t.status === 'pending').length || 0} nhiệm vụ
        </span>
      </div>
    </div>
  )
}
