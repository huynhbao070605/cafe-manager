import { useState } from 'react'
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
import { today } from '../../utils/dateUtils'

const priorities = ['high', 'medium', 'low']
const priorityLabels = { high: 'Cao', medium: 'Trung Bình', low: 'Thấp' }
const priorityColors = { high: 'red', medium: 'amber', low: 'gray' }

export default function TaskList({ employees, onAddTask, onUpdateTask, onDeleteTask }) {
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [newTask, setNewTask] = useState({ employeeId: employees[0]?.id || '', title: '', dueDate: today(), priority: 'medium' })

  const allTasks = employees.flatMap(emp =>
    (emp.tasks || []).map(t => ({ ...t, employeeName: emp.name, employeeId: emp.id }))
  )

  const filtered = allTasks.filter(t =>
    filter === 'all' ? true :
    filter === 'pending' ? t.status === 'pending' :
    t.status === 'completed'
  )

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newTask.title) return
    const { employeeId, ...task } = newTask
    onAddTask(employeeId, task)
    setNewTask({ employeeId: employees[0]?.id || '', title: '', dueDate: today(), priority: 'medium' })
    setShowForm(false)
  }

  const toggle = (task) =>
    onUpdateTask(task.employeeId, task.id, {
      status: task.status === 'completed' ? 'pending' : 'completed'
    })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          {[['all', 'Tất Cả'], ['pending', 'Đang Chờ'], ['completed', 'Hoàn Thành']].map(([v, l]) => (
            <button key={v} onClick={() => setFilter(v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                filter === v ? 'bg-cafe-500 text-white' : 'bg-cream-200 text-cafe-600 hover:bg-cream-300'
              }`}>
              {l}
            </button>
          ))}
        </div>
        <Button size="sm" onClick={() => setShowForm(s => !s)}>
          <Plus size={14} /> Thêm Nhiệm Vụ
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="bg-cream-100 rounded-xl p-4 space-y-3 border border-cream-300">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <input
                required
                placeholder="Tên nhiệm vụ *"
                value={newTask.title}
                onChange={e => setNewTask(f => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
              />
            </div>
            <select
              value={newTask.employeeId}
              onChange={e => setNewTask(f => ({ ...f, employeeId: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
            >
              {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
            <select
              value={newTask.priority}
              onChange={e => setNewTask(f => ({ ...f, priority: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
            >
              {priorities.map(p => <option key={p} value={p}>{priorityLabels[p]}</option>)}
            </select>
            <input
              type="date"
              value={newTask.dueDate}
              onChange={e => setNewTask(f => ({ ...f, dueDate: e.target.value }))}
              className="px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="secondary" size="sm" onClick={() => setShowForm(false)}>Huỷ</Button>
            <Button type="submit" size="sm">Thêm</Button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {filtered.length === 0 && (
          <p className="text-center text-sm text-cafe-400 py-10">Không có nhiệm vụ nào</p>
        )}
        {filtered.map(task => (
          <div key={task.id} className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${
            task.status === 'completed' ? 'bg-cream-100 border-cream-200 opacity-60' : 'bg-cream-50 border-cream-300'
          }`}>
            <button onClick={() => toggle(task)} className="mt-0.5 shrink-0">
              {task.status === 'completed'
                ? <CheckCircle size={18} className="text-green-500" />
                : <Circle size={18} className="text-cafe-300" />}
            </button>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-cafe-400' : 'text-cafe-800'}`}>
                {task.title}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-xs text-cafe-400">{task.employeeName}</span>
                <Badge color={priorityColors[task.priority]}>{priorityLabels[task.priority]}</Badge>
                {task.dueDate && <span className="text-xs text-cafe-400">Hạn: {task.dueDate.split('-').reverse().join('/')}</span>}
              </div>
            </div>
            <Button
              variant="ghost" size="sm"
              className="text-red-300 hover:text-red-500 shrink-0"
              onClick={() => onDeleteTask(task.employeeId, task.id)}
            >
              <Trash2 size={14} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
