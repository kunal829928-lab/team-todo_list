import { useState } from 'react'

function TaskForm({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState('Team')

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({ title, priority, dueDate, category })
    setTitle('')
    setPriority('medium')
    setDueDate('')
    setCategory('Team')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="form-title">
        <span>Task name</span>
        <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" maxLength={140} required />
      </label>
      <label><span>Priority</span><select value={priority} onChange={(event) => setPriority(event.target.value)}><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></label>
      <label><span>Due date</span><input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} /></label>
      <label><span>List</span><input value={category} onChange={(event) => setCategory(event.target.value)} maxLength={28} /></label>
      <div className="form-actions"><button type="button" className="secondary-button" onClick={onCancel}>Cancel</button><button type="submit" className="primary-button">Save task</button></div>
    </form>
  )
}

export default TaskForm
