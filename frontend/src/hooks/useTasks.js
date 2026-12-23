import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask as removeTask,
} from '../services/api.js'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [activeView, setActiveView] = useState('all')
  const [search, setSearch] = useState('')
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const today = localDateString(new Date())

  const loadTasks = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await getTasks()
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Could not load tasks from backend.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Load tasks from FastAPI backend when the app opens
  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount
  const todayCount = tasks.filter((task) => !task.completed && task.dueDate === today).length
  const upcomingCount = tasks.filter((task) => !task.completed && task.dueDate > today).length
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0

  const navigation = [
    { id: 'all', label: 'All tasks', icon: '▦', count: tasks.length },
    { id: 'today', label: 'Today', icon: '◷', count: todayCount },
    { id: 'upcoming', label: 'Upcoming', icon: '↗', count: upcomingCount },
    { id: 'completed', label: 'Completed', icon: '✓', count: completedCount },
  ]

  const visibleTasks = useMemo(() => tasks
    .filter((task) => {
      const matchesView = activeView === 'all'
        || (activeView === 'today' && !task.completed && task.dueDate === today)
        || (activeView === 'upcoming' && !task.completed && task.dueDate > today)
        || (activeView === 'completed' && task.completed)
      const matchesSearch = `${task.title} ${task.category}`.toLowerCase().includes(search.trim().toLowerCase())
      return matchesView && matchesSearch
    })
    .sort((first, second) => Number(first.completed) - Number(second.completed)
      || (PRIORITY_ORDER[first.priority] ?? 1) - (PRIORITY_ORDER[second.priority] ?? 1)
      || (first.dueDate || '9999-99-99').localeCompare(second.dueDate || '9999-99-99')),
  [tasks, activeView, search, today])

  async function addTask(taskDetails) {
    const cleanTitle = taskDetails.title.trim()
    if (!cleanTitle) {
      throw new Error('Please enter a task title.')
    }

    try {
      setError(null)
      const created = await createTask({
        title: cleanTitle,
        priority: taskDetails.priority || 'medium',
        dueDate: taskDetails.dueDate || '',
        completed: false,
        category: taskDetails.category?.trim() || 'Team',
      })
      setTasks((prev) => [created, ...prev])
      setIsAddTaskOpen(false)
      return created
    } catch (err) {
      const message = err.message || 'Could not add task.'
      setError(message)
      throw err
    }
  }

  async function toggleTask(taskId) {
    const target = tasks.find((task) => task.id === taskId)
    if (!target) return

    try {
      setError(null)
      const updated = await updateTask(taskId, { completed: !target.completed })
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, ...updated } : task))
      )
    } catch (err) {
      setError(err.message || 'Could not update task.')
    }
  }

  async function deleteTask(taskId) {
    try {
      setError(null)
      await removeTask(taskId)
      setTasks((prev) => prev.filter((task) => task.id !== taskId))
    } catch (err) {
      setError(err.message || 'Could not delete task.')
    }
  }

  function openAddTask() {
    setIsAddTaskOpen(true)
  }

  function closeAddTask() {
    setIsAddTaskOpen(false)
  }

  return {
    tasks,
    visibleTasks,
    navigation,
    activeView,
    setActiveView,
    search,
    setSearch,
    activeCount,
    completedCount,
    today,
    progress,
    isLoading,
    error,
    retry: loadTasks,
    isAddTaskOpen,
    openAddTask,
    closeAddTask,
    addTask,
    toggleTask,
    deleteTask,
  }
}