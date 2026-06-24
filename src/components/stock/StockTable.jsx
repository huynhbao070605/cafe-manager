import { useState } from 'react'
import { Edit2, Trash2, AlertTriangle } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import Modal from '../ui/Modal'
import ConfirmDialog from '../ui/ConfirmDialog'
import StockForm from './StockForm'
import EmptyState from '../ui/EmptyState'

export default function StockTable({ items, onUpdate, onDelete }) {
  const [editItem, setEditItem] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  if (!items.length) {
    return <EmptyState title="Chưa có nguyên liệu" description="Thêm nguyên liệu đầu tiên vào kho." />
  }

  return (
    <>
      <div className="overflow-x-auto rounded-xl shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-300 text-cafe-600">
              <th className="text-left px-4 py-3 font-medium">Tên</th>
              <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Danh Mục</th>
              <th className="text-right px-4 py-3 font-medium">Số Lượng</th>
              <th className="text-right px-4 py-3 font-medium hidden sm:table-cell">Tối Thiểu</th>
              <th className="text-right px-4 py-3 font-medium hidden lg:table-cell">Giá/ĐV</th>
              <th className="text-left px-4 py-3 font-medium hidden xl:table-cell">Nhà CC</th>
              <th className="text-right px-4 py-3 font-medium">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200 bg-cream-50">
            {items.map(item => {
              const isLow = Number(item.quantity) < Number(item.minQuantity)
              return (
                <tr key={item.id} className={`hover:bg-cream-100 transition-colors ${isLow ? 'bg-amber-50/50' : ''}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {isLow && <AlertTriangle size={14} className="text-amber-500 shrink-0" />}
                      <span className="font-medium text-cafe-800">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <Badge color="brown">{item.category || '—'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={`font-medium ${isLow ? 'text-red-600' : 'text-cafe-700'}`}>
                      {item.quantity} {item.unit}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-cafe-400 hidden sm:table-cell">
                    {item.minQuantity} {item.unit}
                  </td>
                  <td className="px-4 py-3 text-right text-cafe-600 hidden lg:table-cell">
                    {Number(item.costPerUnit).toLocaleString('vi-VN')}₫
                  </td>
                  <td className="px-4 py-3 text-cafe-500 hidden xl:table-cell">{item.supplier || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setEditItem(item)}>
                        <Edit2 size={14} />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600" onClick={() => setDeleteId(item.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Chỉnh Sửa Nguyên Liệu">
        {editItem && (
          <StockForm
            initial={editItem}
            onSave={data => onUpdate(editItem.id, data)}
            onClose={() => setEditItem(null)}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => onDelete(deleteId)}
        title="Xoá Nguyên Liệu"
        message="Bạn có chắc muốn xoá nguyên liệu này? Hành động này không thể hoàn tác."
        confirmLabel="Xoá"
        danger
      />
    </>
  )
}
