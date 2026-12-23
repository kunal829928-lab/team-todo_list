import Loading from '../components/Loading.jsx'
import TaskForm from '../components/TaskForm.jsx'
import TaskList from '../components/TaskList.jsx'

function Home({ taskWorkspace }) {
  const {
    activeView, activeCount, completedCount, tasks, visibleTasks, navigation, search, today, progress,
    isLoading, error, retry, isAddTaskOpen, openAddTask, closeAddTask, addTask, toggleTask, deleteTask,
  } = taskWorkspace
  const viewLabel = navigation.find((item) => item.id === activeView)?.label || 'All tasks'

  async function handleAddTask(taskDetails) {
    await addTask(taskDetails)
  }

  return (
    <main className="main-area" id="tasks">
      <div className="content-wrap">
        <section className="welcome-row">
          <div><p className="eyebrow">MONDAY, YOUR WAY</p><h1>Make room for<br /><em>good work.</em></h1><p className="welcome-copy">A focused list for the things your team wants to get done.</p></div>
          <div className="progress-card"><div className="progress-ring" style={{ '--progress': `${progress}%` }}><span>{progress}<small>%</small></span></div><div><strong>{completedCount} of {tasks.length} done</strong><p>Keep your momentum going.</p></div></div>
        </section>

        <section className="tasks-panel" aria-labelledby="tasks-heading">
          <div className="panel-heading">
            <div><p className="eyebrow">YOUR WORKSPACE</p><h2 id="tasks-heading">{viewLabel} <span>{activeCount} active</span></h2></div>
            <button className="primary-button" onClick={openAddTask}>＋ <span>New task</span></button>
          </div>

          {error && (
            <div className="error-message" role="alert">
              <span>{error}</span>
              <button type="button" className="secondary-button" onClick={retry}>
                Retry
              </button>
            </div>
          )}

          {isAddTaskOpen && <TaskForm onSubmit={handleAddTask} onCancel={closeAddTask} />}
          <div className="task-toolbar"><span>{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span><span className="sort-note">Priority <span aria-hidden="true">↓</span></span></div>
          {isLoading
            ? <Loading />
            : (!error || tasks.length > 0) && (
                <TaskList
                  tasks={visibleTasks}
                  today={today}
                  search={search}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onCreateTask={openAddTask}
                />
              )}
          <p className="storage-note"><span /> Your tasks are synced with your workspace.</p>
        </section>
        <footer className="page-footer">Clear the list. Clear the mind. <span>✦</span></footer>
      </div>
    </main>
  )
}

export default Home