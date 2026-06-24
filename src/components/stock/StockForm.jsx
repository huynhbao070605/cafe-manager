import { useState } from 'react'
import Button from '../ui/Button'

const units = ['kg', 'lít', 'gói', 'chai', 'lon', 'hộp', 'cái', 'g', 'ml']
const defaultForm = { name: '', category: '', unit: 'kg', quantity: '', minQuantity: '', costPerUnit: '', supplier: '' }

export default function StockForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || defaultForm)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      ...form,
      quantity: Number(form.quantity),
      minQuantity: Number(form.minQuantity),
      costPerUnit: Number(form.costPerUnit),
    })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-cafe-600 mb-1">Tên Nguyên Liệu *</label>
          <input
            required
            value={form.name}
            onChange={e => set('name', e.target.value)}
            placeholder="Vd: Hạt Cà Phê Arabica"
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400 placeholder:text-cafe-300"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Danh Mục</label>
          <input
            value={form.category}
            onChange={e => set('category', e.target.value)}
            placeholder="Vd: Cà Phê"
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400 placeholder:text-cafe-300"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Đơn Vị *</label>
          <select
            value={form.unit}
            onChange={e => set('unit', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          >
            {units.map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Số Lượng Hiện Tại *</label>
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={form.quantity}
            onChange={e => set('quantity', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Số Lượng Tối Thiểu *</label>
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={form.minQuantity}
            onChange={e => set('minQuantity', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Giá / Đơn Vị (₫)</label>
          <input
            type="number"
            min="0"
            value={form.costPerUnit}
            onChange={e => set('costPerUnit', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Nhà Cung Cấp</label>
          <input
            value={form.supplier}
            onChange={e => set('supplier', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>Huỷ</Button>
        <Button type="submit">{initial ? 'Cập Nhật' : 'Thêm'}</Button>
      </div>
    </form>
  )
}
