import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import Button from '../ui/Button'
import { today } from '../../utils/dateUtils'

const methods = ['cash', 'transfer', 'card']
const methodLabels = { cash: 'Tiền Mặt', transfer: 'Chuyển Khoản', card: 'Thẻ' }

function emptyItem() {
  return { name: '', quantity: 1, unitPrice: 0, recipeId: null }
}

export default function OrderForm({ onSave, onClose, recipes = [] }) {
  const [date, setDate] = useState(today())
  const [items, setItems] = useState([emptyItem()])
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [notes, setNotes] = useState('')

  const total = items.reduce((s, i) => s + Number(i.quantity) * Number(i.unitPrice), 0)

  const setItem = (idx, key, val) =>
    setItems(prev => prev.map((it, i) => i === idx ? { ...it, [key]: val } : it))

  const pickRecipe = (idx, recipeId) => {
    const r = recipes.find(r => r.id === recipeId)
    if (r) setItems(prev => prev.map((it, i) =>
      i === idx ? { ...it, name: r.name, unitPrice: r.sellingPrice, recipeId: r.id } : it
    ))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!items.some(i => i.name)) return
    onSave({ date, items, totalAmount: total, paymentMethod, notes })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Ngày</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Thanh Toán</label>
          <select
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          >
            {methods.map(m => <option key={m} value={m}>{methodLabels[m]}</option>)}
          </select>
        </div>
      </div>

      {/* Items */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-medium text-cafe-600">Danh Sách Món</label>
          <Button type="button" variant="ghost" size="sm" onClick={() => setItems(p => [...p, emptyItem()])}>
            <Plus size={14} /> Thêm món
          </Button>
        </div>
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-2 items-start">
              <div className="flex-1 min-w-0">
                {recipes.length > 0 ? (
                  <select
                    value={item.recipeId || ''}
                    onChange={e => e.target.value ? pickRecipe(idx, e.target.value) : setItem(idx, 'recipeId', null)}
                    className="w-full px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400 mb-1"
                  >
                    <option value="">-- Chọn món / nhập tên --</option>
                    {recipes.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                ) : null}
                <input
                  placeholder="Tên món *"
                  value={item.name}
                  onChange={e => setItem(idx, 'name', e.target.value)}
                  required={idx === 0}
                  className="w-full px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
                />
              </div>
              <input
                type="number" min="1"
                value={item.quantity}
                onChange={e => setItem(idx, 'quantity', e.target.value)}
                className="w-16 px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
                placeholder="SL"
              />
              <input
                type="number" min="0"
                value={item.unitPrice}
                onChange={e => setItem(idx, 'unitPrice', e.target.value)}
                className="w-24 px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
                placeholder="Giá"
              />
              <button
                type="button"
                onClick={() => setItems(p => p.filter((_, i) => i !== idx))}
                disabled={items.length === 1}
                className="p-1.5 rounded-lg hover:bg-red-50 text-cafe-300 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-cafe-600 mb-1">Ghi Chú</label>
        <input
          value={notes}
          onChange={e => setNotes(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
        />
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-cream-300">
        <p className="text-sm font-semibold text-cafe-800">
          Tổng: <span className="text-cafe-500">{total.toLocaleString('vi-VN')}₫</span>
        </p>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>Huỷ</Button>
          <Button type="submit">Lưu Đơn</Button>
        </div>
      </div>
    </form>
  )
}
