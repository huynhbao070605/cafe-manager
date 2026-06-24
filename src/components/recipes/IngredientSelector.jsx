import { Trash2, Plus } from 'lucide-react'
import Button from '../ui/Button'

export default function IngredientSelector({ ingredients, onChange, stockItems }) {
  const add = () =>
    onChange([...ingredients, { stockId: '', name: '', quantity: '', unit: '' }])

  const remove = (idx) =>
    onChange(ingredients.filter((_, i) => i !== idx))

  const update = (idx, key, val) =>
    onChange(ingredients.map((ing, i) => i === idx ? { ...ing, [key]: val } : ing))

  const pickStock = (idx, stockId) => {
    const item = stockItems.find(s => s.id === stockId)
    if (item) onChange(ingredients.map((ing, i) =>
      i === idx ? { ...ing, stockId: item.id, name: item.name, unit: item.unit } : ing
    ))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-cafe-600">Nguyên Liệu</label>
        <Button type="button" variant="ghost" size="sm" onClick={add}>
          <Plus size={14} /> Thêm
        </Button>
      </div>
      {ingredients.length === 0 && (
        <p className="text-xs text-cafe-400 py-3 text-center border border-dashed border-cream-400 rounded-lg">
          Chưa có nguyên liệu nào
        </p>
      )}
      <div className="space-y-2">
        {ingredients.map((ing, idx) => (
          <div key={idx} className="flex gap-2 items-start">
            <div className="flex-1">
              <select
                value={ing.stockId || ''}
                onChange={e => pickStock(idx, e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-xs focus:outline-none focus:ring-2 focus:ring-cafe-400 mb-1"
              >
                <option value="">-- Chọn từ kho --</option>
                {stockItems.map(s => <option key={s.id} value={s.id}>{s.name} ({s.unit})</option>)}
              </select>
              {!ing.stockId && (
                <input
                  placeholder="Hoặc nhập tên thủ công"
                  value={ing.name}
                  onChange={e => update(idx, 'name', e.target.value)}
                  className="w-full px-2 py-1 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-xs focus:outline-none focus:ring-2 focus:ring-cafe-400"
                />
              )}
            </div>
            <input
              type="number"
              min="0"
              step="0.001"
              value={ing.quantity}
              onChange={e => update(idx, 'quantity', e.target.value)}
              placeholder="SL"
              className="w-20 px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-xs focus:outline-none focus:ring-2 focus:ring-cafe-400"
            />
            <input
              value={ing.unit}
              onChange={e => update(idx, 'unit', e.target.value)}
              placeholder="ĐV"
              className="w-14 px-2 py-1.5 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-xs focus:outline-none focus:ring-2 focus:ring-cafe-400"
            />
            <button
              type="button"
              onClick={() => remove(idx)}
              className="p-1.5 rounded-lg hover:bg-red-50 text-cafe-300 hover:text-red-500"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
