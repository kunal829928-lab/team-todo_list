import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { useTasks } from './hooks/useTasks.js'

function App() {
  const taskWorkspace = useTasks()
  const isHomePage = window.location.pathname === '/' || window.location.pathname.endsWith('/index.html')

  if (!isHomePage) return <NotFound />

  return (
    <div className="app-shell">
      <Navbar
        navigation={taskWorkspace.navigation}
        activeView={taskWorkspace.activeView}
        onViewChange={taskWorkspace.setActiveView}
        onAddTask={taskWorkspace.openAddTask}
        search={taskWorkspace.search}
        onSearchChange={taskWorkspace.setSearch}
      />
      <Home taskWorkspace={taskWorkspace} />
    </div>
  )
}

export default App
