import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import AlertBanner from '../components/ui/AlertBanner'
import StockForm from '../components/stock/StockForm'
import StockTable from '../components/stock/StockTable'
import { useStock } from '../hooks/useStock'

export default function StockPage() {
  const { items, addItem, updateItem, deleteItem, lowStockItems, categories } = useStock()
  const [showAdd, setShowAdd] = useState(false)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('Tất Cả')

  const filtered = items.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.supplier?.toLowerCase().includes(search.toLowerCase())
    const matchCat = catFilter === 'Tất Cả' || i.category === catFilter
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-4">
      {lowStockItems.length > 0 && (
        <AlertBanner type="warning">
          <strong>{lowStockItems.length} mặt hàng</strong> dưới mức tối thiểu:{' '}
          {lowStockItems.map(i => i.name).join(', ')}.
        </AlertBanner>
      )}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cafe-300" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm nguyên liệu..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-cream-400 bg-cream-50 text-sm text-cafe-800 focus:outline-none focus:ring-2 focus:ring-cafe-400 placeholder:text-cafe-300"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['Tất Cả', ...categories].map(cat => (
            <button
              key={cat}
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                catFilter === cat
                  ? 'bg-cafe-500 text-white'
                  : 'bg-cream-200 text-cafe-600 hover:bg-cream-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <Button onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Thêm
        </Button>
      </div>

      <p className="text-xs text-cafe-400">{filtered.length} / {items.length} mặt hàng</p>

      <StockTable items={filtered} onUpdate={updateItem} onDelete={deleteItem} />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Thêm Nguyên Liệu">
        <StockForm onSave={addItem} onClose={() => setShowAdd(false)} />
      </Modal>
    </div>
  )
}
