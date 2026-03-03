import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { scans } from '../data/scans.js'

const steps = ['Spidering', 'Analyzing', 'Correlating', 'Reporting']

const consoleData = {
  all: [
    '[10:41:01] Starting target discovery',
    '[10:41:04] Queueing endpoint crawl: /api/v1',
    '[10:41:12] Passive scan signatures loaded',
    '[10:41:16] Awaiting worker availability',
  ],
  spidering: [
    '[10:41:01] Spider started',
    '[10:41:03] /login discovered',
    '[10:41:05] /orders/:id discovered',
  ],
  reporting: [
    '[10:41:22] Aggregating final findings',
    '[10:41:27] Building scan report payload',
  ],
}

function ScanDetail() {
  const { scanId } = useParams()
  const [activeTab, setActiveTab] = useState('all')
  const scan = scans.find((item) => item.id === scanId)
  const logs = useMemo(() => consoleData[activeTab] || [], [activeTab])
  const progressValue = 0

  return (
    <main className="scan-detail-page">
      <section className="scan-detail-shell">
        <header className="scan-top">
          <div className="scan-top-left">
            <div className="progress-ring-wrap">
              <svg viewBox="0 0 120 120" className="progress-ring" aria-hidden="true">
                <circle cx="60" cy="60" r="52" className="progress-track" />
                <circle cx="60" cy="60" r="52" className="progress-value" />
              </svg>
              <div className="progress-text">{progressValue}%</div>
            </div>
            <div>
              <p className="eyebrow">Scan Pipeline</p>
              <h1>{scan?.name || 'Scan Not Found'}</h1>
              <p className="scan-subtitle">ID: {scanId}</p>
            </div>
          </div>

          <Link to="/dashboard" className="dashboard-link">
            Back to dashboard
          </Link>
        </header>

        <section className="scan-steps">
          {steps.map((step, index) => (
            <div key={step} className={`step-item${index === 0 ? ' step-active' : ''}`}>
              <span>{step}</span>
            </div>
          ))}
        </section>

        <section className="scan-meta">
          <article>
            <p>Status</p>
            <strong>{scan?.status || 'Unknown'}</strong>
          </article>
          <article>
            <p>Type</p>
            <strong>{scan?.type || 'Unknown'}</strong>
          </article>
          <article>
            <p>Owner</p>
            <strong>{scan?.owner || 'Unknown'}</strong>
          </article>
          <article>
            <p>Last Scan</p>
            <strong>{scan?.lastScan || 'N/A'}</strong>
          </article>
        </section>

        <section className="scan-bottom">
          <article className="scan-console">
            <header className="panel-header">
              <h2>Live Console</h2>
              <div className="tab-row">
                <button
                  className={`tab-btn${activeTab === 'all' ? ' tab-active' : ''}`}
                  type="button"
                  onClick={() => setActiveTab('all')}
                >
                  All
                </button>
                <button
                  className={`tab-btn${activeTab === 'spidering' ? ' tab-active' : ''}`}
                  type="button"
                  onClick={() => setActiveTab('spidering')}
                >
                  Spidering
                </button>
                <button
                  className={`tab-btn${activeTab === 'reporting' ? ' tab-active' : ''}`}
                  type="button"
                  onClick={() => setActiveTab('reporting')}
                >
                  Reporting
                </button>
              </div>
            </header>
            <pre className="console-stream">{logs.join('\n')}</pre>
          </article>

          <article className="finding-log">
            <header className="panel-header">
              <h2>Finding Log</h2>
            </header>
            <div className="finding-stack">
              <div className="finding-item finding-critical">
                <strong>SQL Injection Risk</strong>
                <p>Detected on `/api/v1/orders` during payload fuzzing.</p>
              </div>
              <div className="finding-item finding-high">
                <strong>Exposed Debug Endpoint</strong>
                <p>Debug metadata is publicly accessible in production.</p>
              </div>
              <div className="finding-item finding-medium">
                <strong>Missing Security Headers</strong>
                <p>Content-Security-Policy header not returned on key routes.</p>
              </div>
            </div>
          </article>
        </section>
      </section>
    </main>
  )
}

export default ScanDetail
