import FilterBar from './FilterBar.jsx'

function Navbar({ navigation, activeView, onViewChange, onAddTask, search, onSearchChange }) {
  return (
    <>
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Daymark home">
          <span className="brand-mark">D</span><span>daymark</span>
        </a>
        <div className="workspace-chip"><span className="workspace-dot" /> Team workspace</div>
        <button className="sidebar-add" onClick={onAddTask}>
          <span aria-hidden="true">＋</span> Add a task
        </button>
        <p className="nav-label">YOUR LISTS</p>
        <FilterBar navigation={navigation} activeView={activeView} onViewChange={onViewChange} />
        <div className="sidebar-tip"><span>✦</span><p>Small steps add up. Keep the next action clear.</p></div>
        <div className="sidebar-user">
          <span className="avatar">P</span>
          <span><strong>Pranav</strong><small>Frontend developer</small></span>
          <span className="user-menu">•••</span>
        </div>
      </aside>

      <header className="topbar">
        <div className="breadcrumb">Workspace <span>/</span> Tasks</div>
        <label className="search-field">
          <span className="icon-mark" aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search tasks" aria-label="Search tasks" />
        </label>
        <button className="top-avatar" aria-label="Pranav profile">P</button>
      </header>
    </>
  )
}

export default Navbar
