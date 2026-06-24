import { useState } from 'react'
import Button from '../ui/Button'

const roles = ['Trưởng Ca', 'Barista', 'Thu Ngân', 'Phục Vụ', 'Bếp', 'Quản Lý']

export default function EmployeeForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || {
    name: '', role: roles[0], phone: '', email: '', startDate: '', active: true
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <form onSubmit={e => { e.preventDefault(); onSave(form); onClose() }} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-cafe-600 mb-1">Họ Tên *</label>
          <input required value={form.name} onChange={e => set('name', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Vị Trí</label>
          <select value={form.role} onChange={e => set('role', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400">
            {roles.map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Ngày Bắt Đầu</label>
          <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Số Điện Thoại</label>
          <input value={form.phone} onChange={e => set('phone', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Email</label>
          <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400" />
        </div>
        <div className="col-span-2 flex items-center gap-2">
          <input type="checkbox" id="active" checked={form.active} onChange={e => set('active', e.target.checked)}
            className="accent-cafe-500" />
          <label htmlFor="active" className="text-sm text-cafe-700">Đang làm việc</label>
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>Huỷ</Button>
        <Button type="submit">{initial ? 'Cập Nhật' : 'Thêm Nhân Viên'}</Button>
      </div>
    </form>
  )
}
