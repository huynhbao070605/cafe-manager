export function calculateRecipeCost(recipe, stockItems) {
  return recipe.ingredients.reduce((total, ing) => {
    const stockItem = stockItems.find(s => s.id === ing.stockId)
    if (!stockItem) return total
    return total + ing.quantity * stockItem.costPerUnit
  }, 0)
}

export function calculateMargin(sellingPrice, costPrice) {
  if (sellingPrice === 0) return 0
  if (costPrice === 0) return 100
  return ((sellingPrice - costPrice) / sellingPrice) * 100
}

export function marginColor(marginPct) {
  if (marginPct >= 65) return 'text-green-600'
  if (marginPct >= 40) return 'text-amber-600'
  return 'text-red-600'
}

export function marginBg(marginPct) {
  if (marginPct >= 65) return 'bg-green-100 text-green-700'
  if (marginPct >= 40) return 'bg-amber-100 text-amber-700'
  return 'bg-red-100 text-red-700'
}

export function formatCurrency(amount, symbol = '₫') {
  return `${amount.toLocaleString('vi-VN')}${symbol}`
}
