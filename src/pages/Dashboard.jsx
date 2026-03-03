import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar.jsx'
import StatusChip from '../components/StatusChip.jsx'
import Button from '../components/Button.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { orgSummary, severityCounts } from '../data/findings.js'
import { scans } from '../data/scans.js'

function Dashboard() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [showLastScanColumn, setShowLastScanColumn] = useState(true)
  const [toastMessage, setToastMessage] = useState('')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const filteredScans = useMemo(() => {
    if (!query.trim()) {
      return scans
    }

    const normalizedQuery = query.toLowerCase().trim()
    return scans.filter((scan) =>
      scan.name.toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  const handleNewScan = () => {
    setToastMessage('New scan created')
    window.setTimeout(() => setToastMessage(''), 2500)
  }

  const handleFilterClick = () => {
    setToastMessage('Filter panel action triggered')
    window.setTimeout(() => setToastMessage(''), 2200)
  }

  const handleColumnToggle = () => {
    setShowLastScanColumn((current) => {
      const next = !current
      setToastMessage(next ? 'Last Scan column shown' : 'Last Scan column hidden')
      return next
    })
    window.setTimeout(() => setToastMessage(''), 1800)
  }

  return (
    <main className="dashboard-shell">
      <Sidebar
        className={isSidebarOpen ? 'sidebar-open' : ''}
        onNavigate={() => setIsSidebarOpen(false)}
      />
      {isSidebarOpen ? (
        <button
          type="button"
          aria-label="Close sidebar"
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
        />
      ) : null}

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-main">
            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <span />
              <span />
              <span />
            </button>
            <p className="eyebrow">Security Overview</p>
            <h1>Dashboard</h1>
          </div>
          <ThemeToggle />
        </header>

        <section className="org-stats-bar">
          {orgSummary.map((stat) => (
            <article key={stat.label} className="org-stat-item">
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </section>

        <section className="severity-cards">
          {severityCounts.map((item) => (
            <article
              key={item.level}
              className={`severity-card severity-card-${item.level.toLowerCase()}`}
            >
              <p>{item.level}</p>
              <strong>{item.count}</strong>
              <small>{item.change} vs last scan window</small>
            </article>
          ))}
        </section>

        <section className="scans-table-wrap">
          <div className="table-toolbar">
            <input
              type="search"
              className="table-search"
              placeholder="Search scan name"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />

            <div className="toolbar-actions">
              <Button type="button" onClick={handleFilterClick}>
                Filter
              </Button>
              <Button
                type="button"
                onClick={handleColumnToggle}
              >
                Columns
              </Button>
              <Button type="button" variant="accent" onClick={handleNewScan}>
                New Scan
              </Button>
            </div>
          </div>

          <div className="table-scroll">
            <table className="scan-table">
              <thead>
                <tr>
                  <th>Scan Name</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Vulnerability</th>
                  {showLastScanColumn ? <th>Last Scan</th> : null}
                </tr>
              </thead>
              <tbody>
                {filteredScans.map((scan) => (
                  <tr
                    key={scan.id}
                    onClick={() => navigate(`/scan/${scan.id}`)}
                    className="scan-row"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        navigate(`/scan/${scan.id}`)
                      }
                    }}
                  >
                    <td>{scan.name}</td>
                    <td>{scan.type}</td>
                    <td>
                      <StatusChip status={scan.status} />
                    </td>
                    <td>{scan.progress}%</td>
                    <td>
                      <div className="vuln-stack">
                        <span className="vuln-chip vuln-critical">
                          {scan.vulnerabilities.critical}
                        </span>
                        <span className="vuln-chip vuln-high">
                          {scan.vulnerabilities.high}
                        </span>
                        <span className="vuln-chip vuln-medium">
                          {scan.vulnerabilities.medium}
                        </span>
                        <span className="vuln-chip vuln-low">
                          {scan.vulnerabilities.low}
                        </span>
                      </div>
                    </td>
                    {showLastScanColumn ? <td>{scan.lastScan}</td> : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {toastMessage ? (
          <div className="dashboard-toast" role="status" aria-live="polite">
            {toastMessage}
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default Dashboard
