import { Edit2, Trash2, BookOpen } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { calculateRecipeCost, calculateMargin, marginBg } from '../../utils/costUtils'

function fmt(n) { return Number(n).toLocaleString('vi-VN') + '₫' }

export default function RecipeCard({ recipe, stockItems, onEdit, onDelete }) {
  const cost = calculateRecipeCost(recipe, stockItems)
  const margin = calculateMargin(recipe.sellingPrice, cost)
  const marginClass = marginBg(margin)

  return (
    <div className="bg-cream-50 rounded-xl p-5 shadow-card hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-cafe-800 text-sm leading-snug">{recipe.name}</h3>
          <Badge color="brown" className="mt-1">{recipe.category}</Badge>
        </div>
        <div className="flex gap-1 shrink-0">
          <Button variant="ghost" size="sm" onClick={() => onEdit(recipe)}>
            <Edit2 size={14} />
          </Button>
          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600" onClick={() => onDelete(recipe.id)}>
            <Trash2 size={14} />
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs border-t border-cream-200 pt-3">
        <div>
          <p className="text-cafe-400">Giá Bán</p>
          <p className="font-semibold text-cafe-700">{fmt(recipe.sellingPrice)}</p>
        </div>
        <div>
          <p className="text-cafe-400">Giá Vốn</p>
          <p className="font-semibold text-cafe-500">{fmt(cost)}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${marginClass}`}>
          {margin.toFixed(0)}% lợi nhuận
        </span>
      </div>

      {recipe.ingredients.length > 0 && (
        <div className="text-xs text-cafe-400">
          <div className="flex items-center gap-1 mb-1">
            <BookOpen size={11} />
            <span className="font-medium">Nguyên liệu</span>
          </div>
          <p className="leading-relaxed">
            {recipe.ingredients.map(i => `${i.name} (${i.quantity}${i.unit})`).join(' · ')}
          </p>
        </div>
      )}

      {recipe.instructions && (
        <p className="text-xs text-cafe-400 italic line-clamp-2">{recipe.instructions}</p>
      )}
    </div>
  )
}
