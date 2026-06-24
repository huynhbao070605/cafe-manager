import { useState } from 'react'
import Button from '../ui/Button'
import IngredientSelector from './IngredientSelector'

const categories = ['Cà Phê Nóng', 'Cà Phê Đá', 'Trà Sữa', 'Đặc Biệt', 'Sinh Tố', 'Nước Ép']
const defaultForm = { name: '', category: categories[0], sellingPrice: '', ingredients: [], instructions: '' }

export default function RecipeForm({ initial, onSave, onClose, stockItems }) {
  const [form, setForm] = useState(initial || defaultForm)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...form, sellingPrice: Number(form.sellingPrice) })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-xs font-medium text-cafe-600 mb-1">Tên Đồ Uống *</label>
          <input
            required
            value={form.name}
            onChange={e => set('name', e.target.value)}
            placeholder="Vd: Caramel Macchiato"
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400 placeholder:text-cafe-300"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Danh Mục</label>
          <select
            value={form.category}
            onChange={e => set('category', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          >
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-cafe-600 mb-1">Giá Bán (₫) *</label>
          <input
            required
            type="number"
            min="0"
            value={form.sellingPrice}
            onChange={e => set('sellingPrice', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
          />
        </div>
      </div>

      <IngredientSelector
        ingredients={form.ingredients}
        onChange={v => set('ingredients', v)}
        stockItems={stockItems}
      />

      <div>
        <label className="block text-xs font-medium text-cafe-600 mb-1">Hướng Dẫn Pha Chế</label>
        <textarea
          value={form.instructions}
          onChange={e => set('instructions', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cafe-400"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onClose}>Huỷ</Button>
        <Button type="submit">{initial ? 'Cập Nhật' : 'Thêm Công Thức'}</Button>
      </div>
    </form>
  )
}
