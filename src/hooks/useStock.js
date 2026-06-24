import { useLocalStorage } from './useLocalStorage'
import { seedStock } from '../utils/seedData'

export function useStock() {
  const [items, setItems] = useLocalStorage('cafe_stock', seedStock)

  const addItem = (item) =>
    setItems(prev => [...prev, { ...item, id: crypto.randomUUID(), lastUpdated: new Date().toISOString() }])

  const updateItem = (id, changes) =>
    setItems(prev => prev.map(i => i.id === id ? { ...i, ...changes, lastUpdated: new Date().toISOString() } : i))

  const deleteItem = (id) =>
    setItems(prev => prev.filter(i => i.id !== id))

  const lowStockItems = items.filter(i => Number(i.quantity) < Number(i.minQuantity))

  const categories = [...new Set(items.map(i => i.category))].sort()

  return { items, addItem, updateItem, deleteItem, lowStockItems, categories }
}
