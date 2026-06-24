import { useState } from 'react'
import { Plus } from 'lucide-react'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import EmptyState from '../components/ui/EmptyState'
import EmployeeCard from '../components/employees/EmployeeCard'
import EmployeeForm from '../components/employees/EmployeeForm'
import ShiftForm from '../components/employees/ShiftForm'
import TaskList from '../components/employees/TaskList'
import { useEmployees } from '../hooks/useEmployees'
import { Users } from 'lucide-react'
import { today } from '../utils/dateUtils'

const tabs = [
  { key: 'roster', label: 'Danh Sách' },
  { key: 'shifts', label: 'Ca Làm Việc' },
  { key: 'tasks', label: 'Nhiệm Vụ' },
]

export default function EmployeesPage() {
  const {
    employees, addEmployee, updateEmployee, deleteEmployee,
    addShift, deleteShift,
    addTask, updateTask, deleteTask,
  } = useEmployees()

  const [tab, setTab] = useState('roster')
  const [showAdd, setShowAdd] = useState(false)
  const [editEmployee, setEditEmployee] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [showShiftForm, setShowShiftForm] = useState(false)
  const [shiftDateFilter, setShiftDateFilter] = useState(today())

  const shiftsToday = employees.flatMap(emp =>
    (emp.shifts || [])
      .filter(s => s.date === shiftDateFilter)
      .map(s => ({ ...s, employeeName: emp.name, employeeRole: emp.role, employeeId: emp.id }))
  ).sort((a, b) => a.startTime.localeCompare(b.startTime))

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-1 bg-cream-200 p-1 rounded-xl">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                tab === t.key ? 'bg-cream-50 text-cafe-700 shadow-sm' : 'text-cafe-500 hover:text-cafe-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === 'roster' && (
          <Button onClick={() => setShowAdd(true)}><Plus size={16} /> Thêm Nhân Viên</Button>
        )}
        {tab === 'shifts' && employees.length > 0 && (
          <Button onClick={() => setShowShiftForm(true)}><Plus size={16} /> Thêm Ca</Button>
        )}
      </div>

      {/* Roster */}
      {tab === 'roster' && (
        employees.length === 0 ? (
          <EmptyState icon={Users} title="Chưa có nhân viên" description="Thêm nhân viên đầu tiên vào đội ngũ."
            action={() => setShowAdd(true)} actionLabel="Thêm Nhân Viên" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {employees.map(emp => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                onEdit={setEditEmployee}
                onDelete={setDeleteId}
              />
            ))}
          </div>
        )
      )}

      {/* Shifts */}
      {tab === 'shifts' && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="date"
              value={shiftDateFilter}
              onChange={e => setShiftDateFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-cream-400 bg-cream-50 text-cafe-800 text-sm focus:outline-none focus:ring-2 focus:ring-cafe-400"
            />
            <span className="text-sm text-cafe-500">{shiftsToday.length} ca làm việc</span>
          </div>

          {shiftsToday.length === 0 ? (
            <div className="text-center py-12 text-cafe-400 text-sm">Không có ca nào ngày này</div>
          ) : (
            <div className="space-y-2">
              {shiftsToday.map(shift => (
                <div key={shift.id} className="bg-cream-50 rounded-xl p-4 shadow-card flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-cafe-200 flex items-center justify-center text-cafe-700 font-bold text-xs">
                      {shift.employeeName.split(' ').map(w => w[0]).slice(-2).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-cafe-800">{shift.employeeName}</p>
                      <p className="text-xs text-cafe-400">{shift.employeeRole}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-cafe-700">{shift.startTime} – {shift.endTime}</p>
                    {shift.note && <p className="text-xs text-cafe-400">{shift.note}</p>}
                  </div>
                  <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600 ml-2"
                    onClick={() => deleteShift(shift.employeeId, shift.id)}>
                    ×
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tasks */}
      {tab === 'tasks' && (
        <TaskList
          employees={employees}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />
      )}

      {/* Modals */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Thêm Nhân Viên">
        <EmployeeForm onSave={addEmployee} onClose={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!editEmployee} onClose={() => setEditEmployee(null)} title="Chỉnh Sửa Nhân Viên">
        {editEmployee && (
          <EmployeeForm
            initial={editEmployee}
            onSave={data => updateEmployee(editEmployee.id, data)}
            onClose={() => setEditEmployee(null)}
          />
        )}
      </Modal>

      <Modal open={showShiftForm} onClose={() => setShowShiftForm(false)} title="Thêm Ca Làm Việc">
        <ShiftForm
          employees={employees.filter(e => e.active)}
          onSave={addShift}
          onClose={() => setShowShiftForm(false)}
        />
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => deleteEmployee(deleteId)}
        title="Xoá Nhân Viên"
        message="Bạn có chắc muốn xoá nhân viên này? Tất cả ca làm và nhiệm vụ sẽ bị xoá."
        confirmLabel="Xoá"
        danger
      />
    </div>
  )
}
