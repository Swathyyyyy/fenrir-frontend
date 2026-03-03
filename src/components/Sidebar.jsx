import { NavLink } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/scan/scan-001', label: 'Scans' },
  { to: '/dashboard', label: 'Findings' },
  { to: '/dashboard', label: 'Settings' },
]

function Sidebar({ className = '', onNavigate }) {
  return (
    <aside className={`dashboard-sidebar${className ? ` ${className}` : ''}`}>
      <div className="sidebar-brand">
        <span className="brand-mark" />
        <div>
          <p>Fenrir</p>
          <small>Security Center</small>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' sidebar-link-active' : ''}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
