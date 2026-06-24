import { format, subDays, parseISO, isToday, isYesterday } from 'date-fns'
import { vi } from 'date-fns/locale'

export function today() {
  return format(new Date(), 'yyyy-MM-dd')
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  return format(parseISO(dateStr), 'dd/MM/yyyy')
}

export function formatDateTime(isoStr) {
  if (!isoStr) return ''
  return format(parseISO(isoStr), 'HH:mm dd/MM/yyyy')
}

export function formatDateLabel(dateStr) {
  const d = parseISO(dateStr)
  if (isToday(d)) return 'Hôm nay'
  if (isYesterday(d)) return 'Hôm qua'
  return format(d, 'dd/MM', { locale: vi })
}

export function last7Days() {
  return Array.from({ length: 7 }, (_, i) =>
    format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
  )
}

export function last30Days() {
  return Array.from({ length: 30 }, (_, i) =>
    format(subDays(new Date(), 29 - i), 'yyyy-MM-dd')
  )
}

export function weekdays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = subDays(new Date(), new Date().getDay() - i)
    return format(d, 'yyyy-MM-dd')
  })
}
