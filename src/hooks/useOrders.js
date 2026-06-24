import { useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { seedOrders } from '../utils/seedData'
import { last7Days, last30Days, today } from '../utils/dateUtils'
import { format, subDays } from 'date-fns'

export function useOrders() {
  const [orders, setOrders] = useLocalStorage('cafe_orders', seedOrders)

  const addOrder = (order) =>
    setOrders(prev => [...prev, {
      ...order,
      id: crypto.randomUUID(),
      date: order.date || today(),
      createdAt: new Date().toISOString(),
    }])

  const updateOrder = (id, changes) =>
    setOrders(prev => prev.map(o => o.id === id ? { ...o, ...changes } : o))

  const deleteOrder = (id) =>
    setOrders(prev => prev.filter(o => o.id !== id))

  const ordersByDate = useMemo(() =>
    orders.reduce((acc, o) => {
      if (!acc[o.date]) acc[o.date] = []
      acc[o.date].push(o)
      return acc
    }, {}), [orders])

  const getOrdersForDate = (dateStr) => ordersByDate[dateStr] || []

  const getRevenueForDate = (dateStr) =>
    (ordersByDate[dateStr] || []).reduce((s, o) => s + Number(o.totalAmount), 0)

  const chartData7 = useMemo(() =>
    last7Days().map(date => ({
      date,
      revenue: getRevenueForDate(date),
      count: (ordersByDate[date] || []).length,
    })), [ordersByDate])

  const chartData30 = useMemo(() =>
    last30Days().map(date => ({
      date,
      revenue: getRevenueForDate(date),
      count: (ordersByDate[date] || []).length,
    })), [ordersByDate])

  const todayRevenue = getRevenueForDate(today())
  const todayCount = (ordersByDate[today()] || []).length

  const yesterdayRevenue = getRevenueForDate(format(subDays(new Date(), 1), 'yyyy-MM-dd'))

  const totalRevenue = orders.reduce((s, o) => s + Number(o.totalAmount), 0)

  return {
    orders,
    addOrder, updateOrder, deleteOrder,
    getOrdersForDate, getRevenueForDate,
    chartData7, chartData30,
    todayRevenue, todayCount, yesterdayRevenue, totalRevenue,
  }
}
