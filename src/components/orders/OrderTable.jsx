import { Fragment, useState } from 'react'
import { Trash2, ChevronDown, ChevronRight } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import ConfirmDialog from '../ui/ConfirmDialog'
import EmptyState from '../ui/EmptyState'
import { ShoppingBag } from 'lucide-react'

const methodLabels = { cash: 'Tiền Mặt', transfer: 'Chuyển Khoản', card: 'Thẻ' }
const methodColors = { cash: 'green', transfer: 'blue', card: 'purple' }

export default function OrderTable({ orders, onDelete }) {
  const [expanded, setExpanded] = useState(null)
  const [deleteId, setDeleteId] = useState(null)

  if (!orders.length) {
    return <EmptyState icon={ShoppingBag} title="Chưa có đơn hàng" description="Thêm đơn hàng đầu tiên cho ngày này." />
  }

  return (
    <>
      <div className="rounded-xl shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-300 text-cafe-600">
              <th className="px-4 py-3 w-8"></th>
              <th className="text-left px-4 py-3 font-medium">Thời Gian</th>
              <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Món</th>
              <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Thanh Toán</th>
              <th className="text-right px-4 py-3 font-medium">Tổng</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200 bg-cream-50">
            {orders.map(order => (
              <Fragment key={order.id}>
                <tr
                  className="hover:bg-cream-100 transition-colors cursor-pointer"
                  onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                >
                  <td className="px-4 py-3 text-cafe-400">
                    {expanded === order.id
                      ? <ChevronDown size={16} />
                      : <ChevronRight size={16} />}
                  </td>
                  <td className="px-4 py-3 text-cafe-600">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
                      : '—'}
                  </td>
                  <td className="px-4 py-3 text-cafe-500 hidden sm:table-cell">
                    {order.items?.length} món
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <Badge color={methodColors[order.paymentMethod] || 'gray'}>
                      {methodLabels[order.paymentMethod] || order.paymentMethod}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-cafe-700">
                    {Number(order.totalAmount).toLocaleString('vi-VN')}₫
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      variant="ghost" size="sm"
                      className="text-red-400 hover:text-red-600"
                      onClick={e => { e.stopPropagation(); setDeleteId(order.id) }}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </td>
                </tr>
                {expanded === order.id && (
                  <tr className="bg-cream-100">
                    <td colSpan={6} className="px-6 py-3">
                      <div className="space-y-1">
                        {order.items?.map((item, i) => (
                          <div key={i} className="flex justify-between text-xs text-cafe-600">
                            <span>{item.name} × {item.quantity}</span>
                            <span>{(Number(item.unitPrice) * Number(item.quantity)).toLocaleString('vi-VN')}₫</span>
                          </div>
                        ))}
                        {order.notes && <p className="text-xs text-cafe-400 mt-1 italic">{order.notes}</p>}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => onDelete(deleteId)}
        title="Xoá Đơn Hàng"
        message="Bạn có chắc muốn xoá đơn hàng này?"
        confirmLabel="Xoá"
        danger
      />
    </>
  )
}
