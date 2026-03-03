import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { scans } from '../data/scans.js'

const steps = [
  'Spidering',
  'Fingerprinting',
  'Verification',
  'Correlation',
  'Reporting',
]

const consoleData = {
  activity: [
    {
      time: '10:41:01',
      text: 'Spider initialized for',
      highlight: 'https://api.projectx.io',
      tone: 'url',
    },
    {
      time: '10:41:07',
      text: 'Endpoint discovered',
      highlight: '/v1/orders/{id}',
      tone: 'url',
    },
    {
      time: '10:41:15',
      text: 'Critical signature matched at',
      highlight: '/v1/auth/callback',
      tone: 'severity',
    },
    {
      time: '10:41:24',
      text: 'Queued verification workers for replay checks',
      highlight: 'worker-group-3',
      tone: 'neutral',
    },
  ],
  loops: [
    {
      time: '10:42:03',
      text: 'Loop #01 replay complete for',
      highlight: '/v1/orders',
      tone: 'url',
    },
    {
      time: '10:42:17',
      text: 'Loop #02 produced High confidence finding on',
      highlight: '/v1/session',
      tone: 'severity',
    },
    {
      time: '10:42:28',
      text: 'Loop #03 pending retry budget',
      highlight: '2 retries left',
      tone: 'neutral',
    },
  ],
}

const findingCards = [
  {
    id: 'f-001',
    severity: 'Critical',
    time: '10:41:15',
    title: 'SQL Injection Candidate',
    endpoint: '/v1/auth/callback',
    description:
      'Payload reflection and database error pattern detected during verification.',
  },
  {
    id: 'f-002',
    severity: 'High',
    time: '10:42:17',
    title: 'Session Fixation Risk',
    endpoint: '/v1/session',
    description:
      'Session token remains valid after privilege boundary transition.',
  },
  {
    id: 'f-003',
    severity: 'Medium',
    time: '10:43:09',
    title: 'Missing Header',
    endpoint: '/v1/orders',
    description: 'Strict-Transport-Security header missing on authenticated route.',
  },
]

const bottomStats = [
  { label: 'Sub-agents', value: '12' },
  { label: 'Parallel Executions', value: '18' },
  { label: 'Operations', value: '2,304' },
  { label: 'Severity Count', value: '3 / 8 / 16 / 7' },
]

function getSeverityBadgeClass(severity) {
  if (severity === 'Critical') return 'sev-critical'
  if (severity === 'High') return 'sev-high'
  if (severity === 'Medium') return 'sev-medium'
  return 'sev-low'
}

function ScanDetail() {
  const { scanId } = useParams()
  const [activeTab, setActiveTab] = useState('activity')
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
                  className={`tab-btn${activeTab === 'activity' ? ' tab-active' : ''}`}
                  type="button"
                  onClick={() => setActiveTab('activity')}
                >
                  Activity Log
                </button>
                <button
                  className={`tab-btn${activeTab === 'loops' ? ' tab-active' : ''}`}
                  type="button"
                  onClick={() => setActiveTab('loops')}
                >
                  Verification Loops
                </button>
              </div>
            </header>
            <div className="console-stream">
              {logs.map((entry) => (
                <p key={`${entry.time}-${entry.highlight}`}>
                  <span className="log-time">[{entry.time}]</span> {entry.text}{' '}
                  <span
                    className={
                      entry.tone === 'severity'
                        ? 'log-highlight-severity'
                        : entry.tone === 'url'
                          ? 'log-highlight-url'
                          : 'log-highlight-neutral'
                    }
                  >
                    {entry.highlight}
                  </span>
                </p>
              ))}
            </div>
          </article>

          <article className="finding-log">
            <header className="panel-header">
              <h2>Finding Log</h2>
            </header>
            <div className="finding-stack">
              {findingCards.map((item) => (
                <article key={item.id} className="finding-item">
                  <div className="finding-head">
                    <span
                      className={`severity-badge ${getSeverityBadgeClass(item.severity)}`}
                    >
                      {item.severity}
                    </span>
                    <span className="finding-time">{item.time}</span>
                  </div>
                  <strong>{item.title}</strong>
                  <p className="finding-endpoint">{item.endpoint}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </article>
        </section>

        <footer className="scan-bottom-bar">
          {bottomStats.map((item) => (
            <div key={item.label} className="scan-bottom-stat">
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          ))}
        </footer>
      </section>
    </main>
  )
}

export default ScanDetail
