import { localDateString } from '../hooks/useTasks.js'

function formatDueDate(dateString) {
  if (!dateString) return 'No due date'
  const date = new Date(`${dateString}T12:00:00`)
  if (Number.isNaN(date.getTime())) return 'No due date'
  if (dateString === localDateString(new Date())) return 'Today'
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(date)
}

function TaskItem({ task, today, onToggle, onDelete }) {
  return (
    <li className={`task-row ${task.completed ? 'is-complete' : ''}`}>
      <label className="task-check">
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`} />
        <span className="checkmark">✓</span>
      </label>
      <div className="task-copy">
        <strong>{task.title}</strong>
        <div className="task-meta"><span className="category-label">{task.category}</span><span className={`priority priority-${task.priority}`}><i />{task.priority}</span></div>
      </div>
      <span className={`due-date ${task.dueDate === today && !task.completed ? 'due-today' : ''}`}><span className="icon-mark" aria-hidden="true">◷</span>{formatDueDate(task.dueDate)}</span>
      <button className="delete-task" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>×</button>
    </li>
  )
}

export default TaskItem
