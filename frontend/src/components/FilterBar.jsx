function FilterBar({ navigation, activeView, onViewChange }) {
  return (
    <nav className="main-nav" aria-label="Task views">
      {navigation.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${activeView === item.id ? 'active' : ''}`}
          onClick={() => onViewChange(item.id)}
          aria-current={activeView === item.id ? 'page' : undefined}
        >
          <span className="icon-mark" aria-hidden="true">{item.icon}</span>
          <span>{item.label}</span>
          <span className="nav-count">{item.count}</span>
        </button>
      ))}
    </nav>
  )
}

export default FilterBar
