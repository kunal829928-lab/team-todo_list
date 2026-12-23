import { useState } from 'react'

function TaskForm({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState('Team')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (isSubmitting) return

    setSubmitError('')
    setIsSubmitting(true)

    try {
      await onSubmit({ title, priority, dueDate, category })

      setTitle('')
      setPriority('medium')
      setDueDate('')
      setCategory('Team')
    } catch (error) {
      setSubmitError(error?.message || 'Failed to save task. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {submitError && (
        <p className="error-message" role="alert">
          {submitError}
        </p>
      )}
      <label className="form-title">
        <span>Task name</span>
        <input
          autoFocus
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to get done?"
          maxLength={140}
          disabled={isSubmitting}
          required
        />
      </label>
      <label>
        <span>Priority</span>
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          disabled={isSubmitting}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
      <label>
        <span>Due date</span>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          disabled={isSubmitting}
        />
      </label>
      <label>
        <span>List</span>
        <input
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          maxLength={28}
          disabled={isSubmitting}
        />
      </label>
      <div className="form-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="primary-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Save task'}
        </button>
      </div>
    </form>
  )
}

export default TaskForm