import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, today, search, onToggle, onDelete, onCreateTask }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <span className="empty-icon">✦</span>
        <h3>{search ? 'No matching tasks' : 'Nothing here yet'}</h3>
        <p>{search ? 'Try a different search.' : 'Add a task to give your next step a home.'}</p>
        <button className="text-button" onClick={onCreateTask}>Create a task <span>→</span></button>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => <TaskItem key={task.id} task={task} today={today} onToggle={onToggle} onDelete={onDelete} />)}
    </ul>
  )
}

export default TaskList
