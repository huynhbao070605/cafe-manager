import { useState } from 'react'
import Button from '../ui/Button'
import { today } from '../../utils/dateUtils'

export default function ShiftForm({ employees, onSave, onClose }) {
  const [form, setForm] = useState({
    employeeId: employees[0]?.id || '',
    date: today(),
    startTime: '07:00',
    endTime: '15:00',
    note: '',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const { employeeId, ...shift } = form
    onSave(employeeId, shift)
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-cafe-600 mb-1">Nhân Viên *</label>
        <select value={form.employeeId} onChange={e => set('employeeId', e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400">
          {employees.map(e => <option key={e.id} value={e.id}>{e.name} — {e.role}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Ngày</label>
          <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Giờ Vào</label>
          <input type="time" value={form.startTime} onChange={e => set('startTime', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Giờ Ra</label>
          <input type="time" value={form.endTime} onChange={e => set('endTime', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-cafe-600 mb-1">Ghi Chú</label>
        <input value={form.note} onChange={e => set('note', e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>Huỷ</Button>
        <Button type="submit">Lưu Ca Làm</Button>
      </div>
    </form>
  )
}
