import { useLocalStorage } from './useLocalStorage'
import { seedEmployees } from '../utils/seedData'

export function useEmployees() {
  const [employees, setEmployees] = useLocalStorage('cafe_employees', seedEmployees)

  const addEmployee = (employee) =>
    setEmployees(prev => [...prev, { ...employee, id: crypto.randomUUID(), shifts: [], tasks: [] }])

  const updateEmployee = (id, changes) =>
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...changes } : e))

  const deleteEmployee = (id) =>
    setEmployees(prev => prev.filter(e => e.id !== id))

  const addShift = (employeeId, shift) =>
    setEmployees(prev => prev.map(e =>
      e.id === employeeId
        ? { ...e, shifts: [...e.shifts, { ...shift, id: crypto.randomUUID() }] }
        : e
    ))

  const deleteShift = (employeeId, shiftId) =>
    setEmployees(prev => prev.map(e =>
      e.id === employeeId
        ? { ...e, shifts: e.shifts.filter(s => s.id !== shiftId) }
        : e
    ))

  const addTask = (employeeId, task) =>
    setEmployees(prev => prev.map(e =>
      e.id === employeeId
        ? { ...e, tasks: [...e.tasks, { ...task, id: crypto.randomUUID(), status: 'pending' }] }
        : e
    ))

  const updateTask = (employeeId, taskId, changes) =>
    setEmployees(prev => prev.map(e =>
      e.id === employeeId
        ? { ...e, tasks: e.tasks.map(t => t.id === taskId ? { ...t, ...changes } : t) }
        : e
    ))

  const deleteTask = (employeeId, taskId) =>
    setEmployees(prev => prev.map(e =>
      e.id === employeeId
        ? { ...e, tasks: e.tasks.filter(t => t.id !== taskId) }
        : e
    ))

  const activeEmployees = employees.filter(e => e.active)

  return {
    employees, addEmployee, updateEmployee, deleteEmployee,
    addShift, deleteShift,
    addTask, updateTask, deleteTask,
    activeEmployees,
  }
}
