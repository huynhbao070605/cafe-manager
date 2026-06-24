import { useState } from 'react'
import { Plus } from 'lucide-react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import RecipeCard from '../components/recipes/RecipeCard'
import RecipeForm from '../components/recipes/RecipeForm'
import { useRecipes } from '../hooks/useRecipes'
import { useStock } from '../hooks/useStock'
import { BookOpen } from 'lucide-react'

export default function RecipesPage() {
  const { recipes, addRecipe, updateRecipe, deleteRecipe, categories } = useRecipes()
  const { items: stockItems } = useStock()
  const [showAdd, setShowAdd] = useState(false)
  const [editRecipe, setEditRecipe] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [catFilter, setCatFilter] = useState('Tất Cả')

  const filtered = catFilter === 'Tất Cả'
    ? recipes
    : recipes.filter(r => r.category === catFilter)

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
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
          <Plus size={16} /> Thêm Công Thức
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Chưa có công thức"
          description="Thêm công thức pha chế đầu tiên."
          action={() => setShowAdd(true)}
          actionLabel="Thêm Công Thức"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              stockItems={stockItems}
              onEdit={setEditRecipe}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Thêm Công Thức" size="lg">
        <RecipeForm
          onSave={addRecipe}
          onClose={() => setShowAdd(false)}
          stockItems={stockItems}
        />
      </Modal>

      <Modal open={!!editRecipe} onClose={() => setEditRecipe(null)} title="Chỉnh Sửa Công Thức" size="lg">
        {editRecipe && (
          <RecipeForm
            initial={editRecipe}
            onSave={data => updateRecipe(editRecipe.id, data)}
            onClose={() => setEditRecipe(null)}
            stockItems={stockItems}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteRecipe(deleteId)}
        title="Xoá Công Thức"
        message="Bạn có chắc muốn xoá công thức này?"
        confirmLabel="Xoá"
        danger
      />
    </div>
  )
}
