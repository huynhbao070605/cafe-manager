import { useLocalStorage } from './useLocalStorage'
import { seedRecipes } from '../utils/seedData'

export function useRecipes() {
  const [recipes, setRecipes] = useLocalStorage('cafe_recipes', seedRecipes)

  const addRecipe = (recipe) =>
    setRecipes(prev => [...prev, { ...recipe, id: crypto.randomUUID(), createdAt: new Date().toISOString() }])

  const updateRecipe = (id, changes) =>
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, ...changes } : r))

  const deleteRecipe = (id) =>
    setRecipes(prev => prev.filter(r => r.id !== id))

  const categories = [...new Set(recipes.map(r => r.category))].sort()

  return { recipes, addRecipe, updateRecipe, deleteRecipe, categories }
}
