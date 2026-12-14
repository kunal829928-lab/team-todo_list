import { useMemo, useState } from 'react'

const STORAGE_KEY = 'team-todo-tasks'
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export function localDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function dateOffset(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return localDateString(date)
}

const EXAMPLE_TASKS = [
  { id: 'sample-1', title: 'Agree on the first project scope', priority: 'high', dueDate: dateOffset(0), completed: false, category: 'Planning' },
  { id: 'sample-2', title: 'Sketch the dashboard wireframe', priority: 'medium', dueDate: dateOffset(1), completed: false, category: 'Design' },
  { id: 'sample-3', title: 'Review the API notes with the team', priority: 'low', dueDate: dateOffset(2), completed: false, category: 'Team' },
  { id: 'sample-4', title: 'Set up the repository structure', priority: 'medium', dueDate: dateOffset(-1), completed: true, category: 'Development' },
]

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    return Array.isArray(savedTasks) ? savedTasks : EXAMPLE_TASKS
  } catch {
    return EXAMPLE_TASKS
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // The app can still work for this session if browser storage is unavailable.
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)
  const [activeView, setActiveView] = useState('all')
  const [search, setSearch] = useState('')
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
  const isLoading = false
  const today = localDateString(new Date())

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
      || PRIORITY_ORDER[first.priority] - PRIORITY_ORDER[second.priority]
      || (first.dueDate || '9999-99-99').localeCompare(second.dueDate || '9999-99-99')),
  [tasks, activeView, search, today])

  function addTask(taskDetails) {
    const cleanTitle = taskDetails.title.trim()
    if (!cleanTitle) return

    const nextTasks = [{
      id: crypto.randomUUID(),
      title: cleanTitle,
      priority: taskDetails.priority,
      dueDate: taskDetails.dueDate,
      completed: false,
      category: taskDetails.category.trim() || 'Team',
    }, ...tasks]
    setTasks(nextTasks)
    saveTasks(nextTasks)
    setIsAddTaskOpen(false)
  }

  function toggleTask(taskId) {
    const nextTasks = tasks.map((task) => task.id === taskId ? { ...task, completed: !task.completed } : task)
    setTasks(nextTasks)
    saveTasks(nextTasks)
  }

  function deleteTask(taskId) {
    const nextTasks = tasks.filter((task) => task.id !== taskId)
    setTasks(nextTasks)
    saveTasks(nextTasks)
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
    isAddTaskOpen,
    openAddTask,
    closeAddTask,
    addTask,
    toggleTask,
    deleteTask,
  }
}
